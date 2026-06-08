.PHONY: user push

user:
	git config user.name "EbraamSobhy"
	git config user.email "ibraam.sobhy2003@gmail.com"

push:
	git add .
	git commit -m "changes"
	git push -u origin master
