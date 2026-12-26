from django.apps import AppConfig
from .words import say


class LibraryConfig(AppConfig):
    name = "library"
    verbose_name = say("Library", "本棚", "书架")
