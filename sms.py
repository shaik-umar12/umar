import pywhatkit
import time

for i in range(50):
    pywhatkit.sendwhatmsg_instantly("+918919246404", f"This is message number {i+1}")
    time.sleep(2)  # Wait between messages to avoid blocking
