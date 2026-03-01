# appintern-django-todos-midterm
Django web app that consumes the JSONPlaceholder Todos API with dynamic DOM interaction (fetch, toggle, add, delete).
- Fetch first 10 todos
- Toggle done/pending with `.done { background: #ccc; }`
- Add todo via POST (shows immediately)
- Delete todo via DELETE (double-click)

## Run locally
```bash
pip install django
python manage.py runserver


Commit it.

---

# Option B: If PyCharm push is confusing (Terminal method)

In PyCharm **Terminal**:

```bash
git init
git add .
git commit -m "Initial commit - Django Todos Midterm"
git branch -M main
git remote add origin https://github.com/YOURUSERNAME/appintern-django-todos-midterm.git
git push -u origin main
