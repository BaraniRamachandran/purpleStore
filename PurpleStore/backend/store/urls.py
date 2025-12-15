from django.urls import path
from .views import product_list, product_detail, register_user, login_user

urlpatterns = [
    path('products/', product_list, name='product-list'),
    path('products/<int:pk>/', product_detail, name='product-detail'),
    path('register/', register_user, name='register'),
    path('login/', login_user, name='login'),
]
