#!/usr/bin/env python3
"""Rend une vidéo texte animée depuis un scenes.json, et génère sous-titres.srt.

Usage : python3 scripts/render_scenes.py contenus/<segment>/<canal>/<dossier>
Sortie : rendus/<dossier>.mp4 et <dossier>/sous-titres.srt
Si assets/logos/logo.png existe (ou logo-fond-sombre.png sur les scènes accent), il est affiché sur les scènes avec "logo": true.
"""
import json, os, subprocess, sys, tempfile

FONT_BOLD = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
FONT_REG = "/usr/share/fonts/opentype/inter/Inter-Regular.otf"
LOGO = "assets/logos/logo.png"
LOGO_SOMBRE = "assets/logos/logo-fond-sombre.png"


def ts(t):
    h, m, s = int(t // 3600), int(t % 3600 // 60), t % 60
    return f"{h:02}:{m:02}:{int(s):02},{int(round((s % 1) * 1000)):03}"


def main(folder):
    cfg = json.load(open(os.path.join(folder, "scenes.json")))
    w, h = cfg["format"]
    col = cfg["couleurs"]
    tmp = tempfile.mkdtemp()
    clips, srt, t = [], [], 0.0
    for sc in cfg["scenes"]:
        d = sc["duree_s"]
        accent = sc.get("visuel") == "accent"
        bg = col["accent"] if accent else col["fond"]
        fg = "white" if accent else col["texte"]
        main_txt = os.path.join(tmp, f"{sc['n']}_t.txt")
        open(main_txt, "w").write(sc["texte_ecran"])
        fade = f"alpha='min(1,t/0.4)'"
        size = int(w * 0.085)
        filt = [f"drawtext=fontfile={FONT_BOLD}:textfile={main_txt}:fontsize={size}:fontcolor={fg}:"
                f"line_spacing={size//4}:x=(w-tw)/2:y=(h-th)/2-{h//12}+{h//40}*max(0\\,1-t/0.4):{fade}"]
        if sc.get("sous_texte"):
            sub_txt = os.path.join(tmp, f"{sc['n']}_s.txt")
            open(sub_txt, "w").write(sc["sous_texte"])
            sub_col = "white" if accent else col["accent"]
            filt.append(f"drawtext=fontfile={FONT_REG}:textfile={sub_txt}:fontsize={size//2}:fontcolor={sub_col}:"
                        f"line_spacing={size//8}:x=(w-tw)/2:y=h*0.62:alpha='if(lt(t,0.5),0,min(1,(t-0.5)/0.4))'")
        if not (sc.get("logo") and os.path.exists(LOGO)):
            wm_col = "white" if accent else col["texte"]
            filt.append(f"drawtext=fontfile={FONT_BOLD}:text='SOLID':fontsize={size//2}:fontcolor={wm_col}@0.6:"
                        f"x=(w-tw)/2:y=h*0.9")
        out = os.path.join(tmp, f"{sc['n']}.mp4")
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"color=c={bg}:s={w}x{h}:d={d}:r=30",
               "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo"]
        vf = ",".join(filt)
        if sc.get("logo") and os.path.exists(LOGO):
            cmd += ["-i", LOGO_SOMBRE if accent and os.path.exists(LOGO_SOMBRE) else LOGO]
            fc = f"[0:v]{vf}[b];[2:v]scale={w//4}:-1[l];[b][l]overlay=(W-w)/2:H*0.72[v]"
            cmd += ["-filter_complex", fc, "-map", "[v]", "-map", "1:a"]
        else:
            cmd += ["-vf", vf, "-map", "0:v", "-map", "1:a"]
        cmd += ["-t", str(d), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-shortest", out]
        subprocess.run(cmd, check=True)
        clips.append(out)
        srt.append(f"{sc['n']}\n{ts(t)} --> {ts(t + d)}\n{sc['voix_off']}\n")
        t += d
    open(os.path.join(folder, "sous-titres.srt"), "w").write("\n".join(srt))
    lst = os.path.join(tmp, "liste.txt")
    open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    os.makedirs("rendus", exist_ok=True)
    final = os.path.join("rendus", os.path.basename(folder.rstrip("/")) + ".mp4")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
                    "-c", "copy", "-movflags", "+faststart", final], check=True)
    print(final)


if __name__ == "__main__":
    main(sys.argv[1])
