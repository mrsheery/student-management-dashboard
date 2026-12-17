#!/bin/bash
set -e

mkdir -p /var/www/student-management-dashboard

cp -r /home/ec2-user/app/dist/. /var/www/student-management-dashboard/

chown -R nginx:nginx /var/www/student-management-dashboard

nginx -t
systemctl restart nginx
