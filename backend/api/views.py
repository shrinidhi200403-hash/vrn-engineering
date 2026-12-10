
from rest_framework import generics
from rest_framework.permissions import AllowAny

from .models import Customer, Enquiry, Review, Product

from .serializers import (
    CustomerSerializer,
    EnquirySerializer,
    ReviewSerializer,
    ProductSerializer,
)


# Customer API
class CustomerListView(generics.ListAPIView):

    queryset = Customer.objects.filter(
        is_active=True
    ).order_by('id')

    serializer_class = CustomerSerializer
    permission_classes = [AllowAny]
    pagination_class = None


# Enquiry API
class EnquiryCreateView(generics.CreateAPIView):

    queryset = Enquiry.objects.all()

    serializer_class = EnquirySerializer
    permission_classes = [AllowAny]


# Review API - Direct Display
class ReviewListCreateView(generics.ListCreateAPIView):

    queryset = Review.objects.filter(
        is_approved=True
    ).order_by('-created_at')

    serializer_class = ReviewSerializer
    permission_classes = [AllowAny]
    pagination_class = None

    def perform_create(self, serializer):
        serializer.save(is_approved=True)


# Product API
class ProductListView(generics.ListAPIView):

    queryset = Product.objects.filter(
        is_active=True
    ).order_by('display_order', 'id')

    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    pagination_class = None
