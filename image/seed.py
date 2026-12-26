from django.contrib.auth.models import User
from library.models import Author, Book
User.objects.create_superuser("demo", "demo@example.com", "demo")
for name, books in {"夏目漱石": [("こころ", 1914), ("坊っちゃん", 1906)], "宮沢賢治": [("注文の多い料理店", 1924)]}.items():
    author = Author.objects.create(name=name)
    Book.objects.bulk_create(Book(title=title, author=author, published=year) for title, year in books)

