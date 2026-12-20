from django.contrib import admin
from django.http import FileResponse, Http404, JsonResponse
from django.urls import path, include, re_path
from django.conf import settings
from django.conf.urls.static import static


def health_check(_request):
    return JsonResponse({'status': 'ok'})


def serve_spa_index(_request):
    index_path = settings.FRONTEND_DIST_DIR / 'index.html'
    if not index_path.is_file():
        raise Http404('Frontend build not found.')
    return FileResponse(open(index_path, 'rb'), content_type='text/html; charset=utf-8')


urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/health/', health_check, name='health-check'),
    path('api/', include('api.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

if settings.FRONTEND_DIST_DIR.exists():
    urlpatterns += [
        re_path(r'^(?!api/|admin/|static/|media/).*$', serve_spa_index, name='spa-index'),
    ]
