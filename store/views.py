import json
from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.contrib.auth.models import User
from .models import Product, Order, OrderItem


def home(request):
    products = Product.objects.all()
    return render(request, 'store/home.html', {'products': products})


def register_user(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        password = request.POST.get('password')

        if User.objects.filter(username=email).exists():
            messages.error(request, 'Email already registered!')
        else:
            User.objects.create_user(
                username=email,
                email=email,
                password=password,
                first_name=name
            )
            messages.success(request, 'Registration successful! Please login.')

    return redirect('home')


def login_user(request):
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')

        user = authenticate(request, username=email, password=password)

        if user is not None:
            login(request, user)
            messages.success(request, 'Login successful!')
        else:
            messages.error(request, 'Invalid email or password!')

    return redirect('home')


def logout_user(request):
    logout(request)
    messages.success(request, 'Logged out successfully!')
    return redirect('home')

def place_order(request):
    if request.method == 'POST':
        if not request.user.is_authenticated:
            messages.error(request, 'Please login before placing an order!')
            return redirect('home')

        try:
            cart = json.loads(request.POST.get('cart', '[]'))

            if not cart:
                messages.error(request, 'Your cart is empty!')
                return redirect('home')

            total = 0
            order_items = []

            for item in cart:
                product = Product.objects.get(id=item['product_id'])
                quantity = int(item.get('quantity', 1))

                if quantity < 1:
                    raise ValueError("Invalid quantity")

                total += product.price * quantity
                order_items.append((product, quantity))

            order = Order.objects.create(
                user=request.user,
                total_amount=total
            )

            for product, quantity in order_items:
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=quantity
                )

            messages.success(request, 'Order placed successfully!')

        except (ValueError, KeyError, Product.DoesNotExist, TypeError):
            messages.error(request, 'Unable to place order. Please try again.')

    return redirect('home')

