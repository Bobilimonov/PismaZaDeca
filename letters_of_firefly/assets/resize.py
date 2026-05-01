from PIL import Image
import os

# НАСТРОЙКИ
MAX_WIDTH = 800  # Максимална ширина в пиксели
QUALITY = 80     # Качество (по-ниско число = по-малък файл)

# Взимаме папката, в която е пуснат файла
folder_path = os.getcwd()

print(f"📂 Работя в папка: {folder_path}")
print("-" * 30)

# Търсим всички картинки (WebP, PNG, JPG)
files = [f for f in os.listdir(folder_path) if f.lower().endswith(('.webp', '.png', '.jpg', '.jpeg'))]

if not files:
    print("❌ Не намерих никакви снимки тук! Сигурен ли си, че сложи скрипта при снимките?")
else:
    for filename in files:
        # Пропускаме самия скрипт
        if filename == "resize.py": continue

        try:
            # 1. Отваряне
            img = Image.open(filename)
            original_size = os.path.getsize(filename) / 1024 # в KB
            
            # 2. Оразмеряване (ако е по-голяма от 800px)
            if img.width > MAX_WIDTH:
                ratio = MAX_WIDTH / float(img.width)
                new_height = int((float(img.height) * float(ratio)))
                img = img.resize((MAX_WIDTH, new_height), Image.Resampling.LANCZOS)
            
            # 3. Запазване (презаписва файла!)
            img.save(filename, optimize=True, quality=QUALITY)
            
            new_size = os.path.getsize(filename) / 1024 # в KB
            print(f"✅ {filename}: {original_size:.1f}KB -> {new_size:.1f}KB")
            
        except Exception as e:
            print(f"⚠️ Грешка с {filename}: {e}")

print("-" * 30)
print("🎉 Готово! Провери размерите сега.")
input("Натисни Enter, за да затвориш...")