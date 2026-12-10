from rest_framework import serializers
from .models import Customer, Enquiry, Review, Product


# Customer Serializer
class CustomerSerializer(serializers.ModelSerializer):

    class Meta:
        model = Customer

        fields = [
            'id',
            'name',
            'logo',
            'description',
            'location',
            'is_active',
        ]


# Enquiry Serializer
class EnquirySerializer(serializers.ModelSerializer):

    class Meta:
        model = Enquiry

        fields = [
            'id',
            'name',
            'company_name',
            'email',
            'phone',
            'message',
            'created_at',
            'is_read',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'is_read',
        ]


# Review Serializer
class ReviewSerializer(serializers.ModelSerializer):

    class Meta:
        model = Review

        fields = [
            'id',
            'name',
            'rating',
            'message',
            'created_at',
            'is_approved',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'is_approved',
        ]


# Product Serializer
class ProductSerializer(serializers.ModelSerializer):

    category_name = serializers.CharField(
        source='get_category_display',
        read_only=True
    )

    class Meta:
        model = Product

        fields = [
            'id',
            'category',
            'category_name',
            'name',
            'image',
            'company',
            'description',
            'type',
            'model',
            'specification',
            'quantity',
            'display_order',
            'is_active',
            'created_at',
            'updated_at',
        ]

        read_only_fields = [
            'id',
            'created_at',
            'updated_at',
        ]