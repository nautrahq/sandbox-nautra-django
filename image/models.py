from django.db import models

class Author(models.Model):
    name = models.CharField(max_length=100, verbose_name="名前")
    class Meta:
        verbose_name = verbose_name_plural = "著者"
    def __str__(self):
        return self.name

class Book(models.Model):
    title = models.CharField(max_length=200, verbose_name="題名")
    author = models.ForeignKey(Author, on_delete=models.CASCADE, verbose_name="著者")
    published = models.IntegerField(verbose_name="出版年")
    finished = models.BooleanField(default=False, verbose_name="読み終えた")
    class Meta:
        verbose_name = verbose_name_plural = "本"
    def __str__(self):
        return self.title
