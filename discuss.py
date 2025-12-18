import valkey as redis
import json

r = redis.Redis(host='localhost', port=7002, db=0)

CHANNEL = "send"

pubsub = r.pubsub()
pubsub.subscribe(CHANNEL)

print(f"Abonné au canal '{CHANNEL}'")

for item in pubsub.listen():
    if item['type'] == 'message':
        messages = item['data']
        message_decode = message.decode('utf-8')

        try:
            message = json.loads(message_decode)
            author = message.get('author', 'Inconnu')
            date = message.get('date', '')
            content = message.get('safeContent', '')
            print(f"[{date}] {author}: {content}")
        except json.JSONDecodeError:
            print(f"Message brut reçu: {message_decode}")
