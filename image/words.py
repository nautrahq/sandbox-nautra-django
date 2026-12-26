from django.utils.functional import lazy
from django.utils.translation import get_language


def say(en, ja, zh):
    """A name in the language of the request; Django's own words come with it."""
    return lazy(lambda: {"ja": ja, "zh": zh}.get((get_language() or "en")[:2], en), str)()
