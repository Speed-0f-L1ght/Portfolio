FROM nginx:latest
RUN ["rm" , "-rf" , "/usr/share/nginx/html"]
COPY public /usr/share/nginx/html/portfolio
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
