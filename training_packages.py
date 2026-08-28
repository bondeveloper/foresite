
import cv2
import os

# Folder where captured images will be saved
save_folder = "package_images"
os.makedirs(save_folder, exist_ok=True)

# Start the webcam
cap = cv2.VideoCapture(0)

if not cap.isOpened():
    print("ERROR: Could not open camera")
    exit()

image_count = 0

print("Package image capture started.")
print("Press SPACE to capture an image.")
print("Press Q to quit.")

while True:
    ret, frame = cap.read()

    if not ret:
        print("ERROR: Could not read frame")
        break

    # Display instructions on the camera feed
    cv2.putText(
        frame,
        f"Images captured: {image_count}",
        (20, 40),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.8,
        (0, 255, 0),
        2
    )

    cv2.putText(
        frame,
        "SPACE = Capture | Q = Quit",
        (20, 75),
        cv2.FONT_HERSHEY_SIMPLEX,
        0.6,
        (0, 255, 0),
        2
    )

    cv2.imshow("Foresite Package Image Capture", frame)

    key = cv2.waitKey(1) & 0xFF

    # Press SPACE to capture an image
    if key == ord(" "):
        filename = os.path.join(
            save_folder,
            f"package_{image_count:04d}.jpg"
        )

        cv2.imwrite(filename, frame)
        print(f"Captured: {filename}")

        image_count += 1

    # Press Q to quit
    elif key == ord("q"):
        break

cap.release()
cv2.destroyAllWindows()
