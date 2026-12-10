from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


# Customer Model
class Customer(models.Model):

    name = models.CharField(max_length=200)
    logo = models.ImageField(upload_to='customers/')
    description = models.TextField()
    location = models.CharField(max_length=200, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


# Customer Enquiry Model
class Enquiry(models.Model):

    name = models.CharField(max_length=200)
    company_name = models.CharField(max_length=200, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=20, blank=True)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    is_read = models.BooleanField(default=False)

    def __str__(self):
        return self.name


# Customer Review Model
class Review(models.Model):

    name = models.CharField(max_length=80)

    rating = models.PositiveSmallIntegerField(
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5),
        ]
    )

    message = models.TextField(max_length=1000)

    created_at = models.DateTimeField(auto_now_add=True)

    is_approved = models.BooleanField(default=False)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} - {self.rating} Stars"


# Product Model
class Product(models.Model):

    CATEGORY_CHOICES = [
        ('machined_components', 'Machined Components'),
        ('machinery', 'Our Machinery'),
        ('precision_instruments', 'Precision Instruments'),
    ]

    category = models.CharField(
        max_length=50,
        choices=CATEGORY_CHOICES
    )

    name = models.CharField(max_length=200)

    image = models.ImageField(
        upload_to='products/'
    )

    company = models.CharField(
        max_length=200,
        blank=True
    )

    description = models.TextField(
        blank=True
    )

    type = models.CharField(
        max_length=200,
        blank=True
    )

    model = models.CharField(
        max_length=200,
        blank=True
    )

    specification = models.TextField(
        blank=True
    )

    quantity = models.PositiveIntegerField(
        null=True,
        blank=True
    )

    display_order = models.PositiveIntegerField(
        default=0
    )

    is_active = models.BooleanField(
        default=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    class Meta:
        ordering = ['display_order', 'id']

    def __str__(self):
        return self.name