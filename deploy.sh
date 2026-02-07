#!/bin/bash
# GPS 2026 Website Deployment Script
# Run this on your Hostinger VPS

set -e

echo "🚀 Deploying GPS 2026 Website..."

# 1. Create directory
mkdir -p /var/www/gps-2026
cd /var/www/gps-2026

# 2. Download the site (you'll need to upload gps-deploy.tar.gz first)
# Option A: If you uploaded via SCP:
# tar -xzf /root/gps-deploy.tar.gz --strip-components=1

# Option B: Download from a URL (replace with your actual URL)
# wget -O gps-deploy.tar.gz YOUR_URL_HERE
# tar -xzf gps-deploy.tar.gz --strip-components=1

echo "✅ Files extracted to /var/www/gps-2026"

# 3. Install nginx if not present
if ! command -v nginx &> /dev/null; then
    echo "📦 Installing nginx..."
    apt-get update
    apt-get install -y nginx
fi

# 4. Create nginx config
cat > /etc/nginx/sites-available/gps-2026 << 'EOF'
server {
    listen 80;
    server_name gps.shaboai.com gps-2026.com www.gps-2026.com;
    
    root /var/www/gps-2026;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# 5. Enable site
ln -sf /etc/nginx/sites-available/gps-2026 /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# 6. Test and reload nginx
nginx -t
systemctl reload nginx

echo "✅ Nginx configured"

# 7. Setup SSL with Certbot (optional but recommended)
if command -v certbot &> /dev/null; then
    echo "🔒 Setting up SSL..."
    certbot --nginx -d gps.shaboai.com --non-interactive --agree-tos -m admin@shaboai.com
else
    echo "💡 To enable HTTPS, run: apt-get install certbot python3-certbot-nginx"
    echo "   Then: certbot --nginx -d gps.shaboai.com"
fi

echo ""
echo "🎉 Deployment complete!"
echo "🌐 Your site should be live at: http://gps.shaboai.com"
echo "   (Make sure your DNS points to this server)"
