import subprocess
from pathlib import Path

SOUND_PATH = Path(__file__).parent / "ulala.wav"


def main():
    subprocess.run(["afplay", str(SOUND_PATH)], check=True)


if __name__ == "__main__":
    main()
