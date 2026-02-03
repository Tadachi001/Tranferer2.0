FROM node:20

WORKDIR /app

# 1. Copier les fichiers de dépendances
COPY package*.json ./
# Copier aussi le dossier prisma pour pouvoir générer le client
COPY prisma ./prisma/

# 2. Installer les dépendances
RUN npm install

# 3. Copier le reste du code
COPY . .

# 4. GÉNÉRER LE CLIENT PRISMA
RUN npx prisma generate

EXPOSE 4000
CMD ["node", "index.js"]
