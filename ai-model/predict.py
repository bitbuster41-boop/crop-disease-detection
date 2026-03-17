import sys
import tensorflow as tf
import numpy as np
from PIL import Image

# Load trained model
model = tf.keras.models.load_model("model/plant_disease_model.h5")

# Disease classes
class_names = [
 "Apple Scab","Apple Black Rot","Apple Cedar Rust","Apple Healthy",
 "Corn Rust","Corn Healthy",
 "Potato Early Blight","Potato Late Blight","Potato Healthy",
 "Tomato Bacterial Spot","Tomato Early Blight","Tomato Late Blight",
 "Tomato Leaf Mold","Tomato Septoria Leaf Spot","Tomato Spider Mites","Tomato Healthy"
]

# Image path from terminal
image_path = sys.argv[1]

# Preprocess image
image = Image.open(image_path).resize((224,224))
img = np.array(image)/255.0
img = np.expand_dims(img, axis=0)

# Prediction
prediction = model.predict(img)

class_id = np.argmax(prediction)
confidence = np.max(prediction)

print(class_names[class_id], confidence)