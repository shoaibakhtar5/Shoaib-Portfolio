#!/usr/bin/env sh
# Downloads your images from your Framer site into assets/img (macOS / Linux)
cd "$(dirname "$0")/assets/img" || exit 1
curl -fsSL -o "portrait.png" "https://framerusercontent.com/images/xZnjnSK2IUi5J3cRxmhGlyoecUM.png" && echo "portrait.png"
curl -fsSL -o "sticker-bolt.png" "https://framerusercontent.com/images/lIIjRX5gxRdY7UWw5wqIXicPOA.png" && echo "sticker-bolt.png"
curl -fsSL -o "sticker-star.png" "https://framerusercontent.com/images/OLDYsHB9RMavvQrkVRNy08ZXYE.png" && echo "sticker-star.png"
curl -fsSL -o "texture.png" "https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png" && echo "texture.png"
curl -fsSL -o "sentra-cover.png" "https://framerusercontent.com/images/UQ2NAdPUbprzzaYFsBfVTOnDzY.png" && echo "sentra-cover.png"
curl -fsSL -o "sentra-2.png" "https://framerusercontent.com/images/S2JwemvFaJ5UiIHQBQpPTLXUzfU.png" && echo "sentra-2.png"
curl -fsSL -o "secure-exam-cover.png" "https://framerusercontent.com/images/LSxYuC4Le0Y2RyMqK11GBX8rLY.png" && echo "secure-exam-cover.png"
curl -fsSL -o "secure-exam-2.png" "https://framerusercontent.com/images/OhbRAnR6xxbuQca6qwfypEfoU.png" && echo "secure-exam-2.png"
curl -fsSL -o "chat-cover.jpg" "https://framerusercontent.com/images/lKWThiRSehIjgW0LFkYnpvwxW6Q.jpg" && echo "chat-cover.jpg"
curl -fsSL -o "chat-2.jpg" "https://framerusercontent.com/images/3DoiAxv6rFPWftjcqV1G7VF1w.jpg" && echo "chat-2.jpg"
curl -fsSL -o "cvhub-cover.png" "https://framerusercontent.com/images/jxq3ZJR9MPuuJT7p0nOLZCnfSM.png" && echo "cvhub-cover.png"
curl -fsSL -o "cvhub-2.png" "https://framerusercontent.com/images/l4rf7QTODVE1xKEySe7uH2Cm1Q.png" && echo "cvhub-2.png"
