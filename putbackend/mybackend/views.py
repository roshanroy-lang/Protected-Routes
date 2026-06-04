from django.shortcuts import render
from rest_framework .response import Response 
from rest_framework .decorators import api_view
from django.contrib.auth.models import User

# Create your views here.
@api_view(['POST'])
def Register(request):
    User.objects.create_user(username=request.data['username'], password=request.data['password'])
    return Response("user created")