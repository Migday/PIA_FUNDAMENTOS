from django.http import HttpResponseRedirect
from django.shortcuts import render
from .models import Members

def add(request):
    return render(request, 'add.html')

def addrecord(request):
    firstname = request.POST['firstname']
    lastname = request.POST['lastname']

    member = Members(firstname=firstname, lastname=lastname)
    member.save()

    return HttpResponseRedirect("/members")
