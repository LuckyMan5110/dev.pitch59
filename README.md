## Installation

##Install nvm
###using CURL:
```
curl -o- https://raw.githubusercontent.com/creationix/nvm/v0.39.0/install.sh | bash
```

or Wget:
```
wget -qO- https://raw.githubusercontent.com/creationix/nvm/v0.39.0/install.sh | bash
```

#### install angular cli, please check which angular version you are working. Open package.json file and check @angular/cli version.

```npm install -g @angular/cli```


### Install node 
```nvm install v9.8.0```

Do:
```
nvm ls-remote
```
The Angular CLI requires a minimum Node.js version of either v12.14 or v14.15.
```
nvm install v12.14
nvm alias default  v12.14
nvm use v12.14
```
build: 
```
npm run build:ssr-dev
npm run build:ssr-prod
```

serve build: 
```
npm run serve:ssr
```


Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The app will automatically reload if you change any of the source files.
Run `ng server --port 8800` for specified port it will run.


## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.
