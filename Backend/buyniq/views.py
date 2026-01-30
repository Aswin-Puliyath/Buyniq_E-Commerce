from django.shortcuts import render
from django.views import View
from django.http import HttpResponse

class cbv(View):
    def get(self,request):
        return HttpResponse("Welcome TO Ooty, Nice To Meet You")