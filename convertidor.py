import os
from PIL import Image

# Carpeta donde tienes tus imágenes originales (jpg, png)
INPUT_DIR = "img_originales" 
# Carpeta donde se guardarán las optimizadas en WebP
OUTPUT_DIR = "img" 

# Ancho máximo permitido (para evitar imágenes de 3000px)
MAX_WIDTH = 1000
# Calidad de compresión WebP (75 a 82 es el punto ideal entre calidad y peso)
CALIDAD = 80

def convertir_a_webp():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)

    extensiones_validas = (".jpg", ".jpeg", ".png")
    
    count = 0
    for archivo in os.listdir(INPUT_DIR):
        if archivo.lower().endswith(extensiones_validas):
            ruta_entrada = os.path.join(INPUT_DIR, archivo)
            nombre_sin_ext = os.path.splitext(archivo)[0]
            ruta_salida = os.path.join(OUTPUT_DIR, f"{nombre_sin_ext}.webp")

            try:
                with Image.open(ruta_entrada) as img:
                    # Convertir a RGB por si el PNG tiene transparencia en canales extraños
                    if img.mode in ("RGBA", "P"):
                        img = img.convert("RGBA")
                    else:
                        img = img.convert("RGB")

                    # Redimensionar proporcionalmente si es más ancha que MAX_WIDTH
                    if img.width > MAX_WIDTH:
                        alto_proporcional = int((MAX_WIDTH / img.width) * img.height)
                        img = img.resize((MAX_WIDTH, alto_proporcional), Image.Resampling.LANCZOS)

                    # Guardar como WebP optimizado
                    img.save(ruta_salida, "WEBP", quality=CALIDAD, method=6)
                    print(f"Optimizado: {archivo} -> {nombre_sin_ext}.webp")
                    count += 1
            except Exception as e:
                print(f"Error procesando {archivo}: {e}")

    print(f"\n¡Listo! Se convirtieron {count} imágenes exitosamente a la carpeta '{OUTPUT_DIR}'.")

if __name__ == "__main__":
    convertir_a_webp()