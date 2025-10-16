from openai import OpenAI

# Call API
client = OpenAI(
    api_key = ''
)
def ask_bot(question: str) -> str:
    try:
        completion = client.chat.completions.create(
            model="gpt-4o-mini", 
            messages=[
                {"role": "system", "content": "Please answer briefly"},
                {"role": "user", "content": question},
            ],
            temperature = 0.7,
            max_tokens = 2
        )
        print(completion)  
        answer = completion.choices[0].message.content
    except Exception as e:
        print("Error:", e)   
        answer = "Sorry, I am stupid"

    return answer


# print("Bot:", ask_bot("Hello, who are you?"))
