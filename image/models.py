from django.db import models
from .words import say


class Author(models.Model):
    name = models.CharField(say("name", "名前", "姓名"), max_length=100)

    class Meta:
        verbose_name = say("author", "著者", "作者")
        verbose_name_plural = say("authors", "著者", "作者")

    def __str__(self):
        return self.name


class Book(models.Model):
    title = models.CharField(say("title", "題名", "书名"), max_length=200)
    author = models.ForeignKey(Author, on_delete=models.CASCADE, verbose_name=say("author", "著者", "作者"))
    published = models.IntegerField(say("published in", "出版年", "出版年份"))
    finished = models.BooleanField(say("finished", "読み終えた", "已读完"), default=False)

    class Meta:
        verbose_name = say("book", "本", "图书")
        verbose_name_plural = say("books", "本", "图书")

    def __str__(self):
        return self.title
