from django.urls import path

from .views import (
    CustomerListView,
    EnquiryCreateView,
    ReviewListCreateView,
    ProductListView,
)


urlpatterns = [
    path(
        'customers/',
        CustomerListView.as_view(),
        name='customers'
    ),

    path(
        'enquiries/',
        EnquiryCreateView.as_view(),
        name='enquiries'
    ),

    path(
        'reviews/',
        ReviewListCreateView.as_view(),
        name='reviews'
    ),

    path(
        'products/',
        ProductListView.as_view(),
        name='products'
    ),
]