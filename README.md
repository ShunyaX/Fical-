# Fical - Anime Streaming Platform

A modern anime streaming web application built with Next.js, featuring user authentication, watchlist management, and a clean, responsive UI.

## ✨ Features

- 🎬 **Browse Anime**: Explore a vast collection of anime titles
- 🔍 **Search Functionality**: Find your favorite anime quickly
- 📋 **Watchlist Management**: Save and manage your anime watchlist
- 🔐 **User Authentication**: Secure login and signup with NextAuth.js
- 📱 **Responsive Design**: Optimized for all devices
- 🎨 **Modern UI**: Built with Tailwind CSS and Framer Motion animations
- 🔄 **Real-time Updates**: Automatic content revalidation
- 🐳 **Docker Support**: Easy deployment with Docker and Docker Compose

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: NextAuth.js
- **Database**: MongoDB with Mongoose ODM
- **Animations**: Framer Motion
- **API**: [Jikan API](https://jikan.moe/) for anime data
- **Icons**: React Icons
- **Carousel**: Swiper.js

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18.x or higher
- npm or yarn
- MongoDB database (local or cloud-based like MongoDB Atlas)
- Docker and Docker Compose (optional, for containerized deployment)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ShunyaX/Fical-.git
   cd Fical-
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   MongoDB_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=your_nextauth_secret_key
   NEXTAUTH_URL=http://localhost:3000
   ```

   - `MongoDB_URI`: Your MongoDB connection string (e.g., `mongodb://localhost:27017/fical` or MongoDB Atlas URI)
   - `NEXTAUTH_SECRET`: Generate a secure random string for NextAuth.js (use `openssl rand -base64 32`)
   - `NEXTAUTH_URL`: Your application URL (use `http://localhost:3000` for local development)

## 💻 Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

The page auto-updates as you edit files in the `src/app` directory.

## 🏗️ Build

Create an optimized production build:

```bash
npm run build
```

## 🎯 Production

Start the production server:

```bash
npm start
```

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. **Ensure you have a `.env` file** with all required environment variables

2. **Build and run the container**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   
   Open [http://localhost:3000](http://localhost:3000)

### Using Docker directly

1. **Build the Docker image**
   ```bash
   docker build --secret id=my_env,src=.env -t fical-app .
   ```

2. **Run the container**
   ```bash
   docker run -p 3000:3000 --env-file .env fical-app
   ```

## 📁 Project Structure

```
Fical-/
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── components/       # React components
│   │   ├── context/          # React context providers
│   │   ├── lib/              # Utility functions and configurations
│   │   │   ├── models/       # MongoDB models
│   │   │   ├── config.ts     # Database configuration
│   │   │   └── authOptions.ts # NextAuth configuration
│   │   ├── Login/            # Login page
│   │   ├── Signup/           # Signup page
│   │   ├── Watchlist/        # Watchlist page
│   │   ├── anime/            # Anime pages
│   │   ├── movielist/        # Movie list page
│   │   ├── search/           # Search page
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   └── types/                # TypeScript type definitions
├── public/                   # Static assets
├── dockerfile                # Docker configuration
├── compose.yaml              # Docker Compose configuration
├── next.config.ts            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts

```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Create production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Anime data provided by [Jikan API](https://jikan.moe/)
- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## 📧 Contact

For any questions or feedback, please open an issue on GitHub.

---

**Note**: Fical does not host or index any anime files. It uses publicly available APIs to provide information about anime titles.
