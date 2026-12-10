
from django.contrib import admin
from .models import Customer, Enquiry, Review, Product


# Customer Admin
@admin.register(Customer)
class CustomerAdmin(admin.ModelAdmin):

    list_display = ('name', 'location', 'is_active')

    search_fields = ('name', 'location')

    list_filter = ('is_active',)


# Enquiry Admin
@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'company_name',
        'email',
        'phone',
        'created_at',
        'is_read',
    )

    search_fields = (
        'name',
        'company_name',
        'email',
        'phone',
        'message',
    )

    list_filter = ('is_read', 'created_at')

    readonly_fields = ('created_at',)

    list_editable = ('is_read',)

    ordering = ('-created_at',)


# Customer Review Admin
@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'rating',
        'message',
        'created_at',
    )

    search_fields = (
        'name',
        'message',
    )

    list_filter = (
        'rating',
        'created_at',
    )

    readonly_fields = (
        'name',
        'rating',
        'message',
        'created_at',
    )

    fields = (
        'name',
        'rating',
        'message',
        'created_at',
    )

    ordering = ('-created_at',)

    # Enable deletion for authorized admin users
    def has_delete_permission(self, request, obj=None):
        return super().has_delete_permission(request, obj)

    # Disable manual review creation
    def has_add_permission(self, request):
        return False


# Product Admin
@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display = (
        'name',
        'category',
        'company',
        'model',
        'quantity',
        'display_order',
        'is_active',
    )

    search_fields = (
        'name',
        'company',
        'type',
        'model',
        'description',
        'specification',
    )

    list_filter = (
        'category',
        'is_active',
        'created_at',
    )

    list_editable = (
        'quantity',
        'display_order',
        'is_active',
    )

    readonly_fields = (
        'created_at',
        'updated_at',
    )

    ordering = (
        'display_order',
        'id',
    )

    fieldsets = (

        ('Product Information', {
            'fields': (
                'category',
                'name',
                'image',
                'description',
            )
        }),

        ('Technical Details', {
            'fields': (
                'company',
                'type',
                'model',
                'specification',
                'quantity',
            )
        }),

        ('Display Settings', {
            'fields': (
                'display_order',
                'is_active',
            )
        }),

        ('Date Information', {
            'fields': (
                'created_at',
                'updated_at',
            )
        }),

    )
