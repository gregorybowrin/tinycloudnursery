# Tiny Cloud Nursery

A safe place for little learners. Built with Next.js, Prisma, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- AWS S3 bucket for file storage

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/gregorybowrin/tinycloudnursery.git
   cd tinycloudnursery
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   Create a `.env` file in the root directory (refer to the project's environment requirements):
   - `DATABASE_URL`: PostgreSQL connection string
   - `NEXTAUTH_SECRET`: Random string for authentication
   - `AWS_REGION`, `AWS_BUCKET_NAME`, etc.: For S3 storage

4. Initialize the database:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment on Hostinger

### Option 1: VPS (Recommended)

1. Connect to your VPS via SSH.
2. Install Node.js, NPM, and PM2.
3. Clone the repo and follow the installation steps above.
4. Build the project:
   ```bash
   npm run build
   ```
5. Start with PM2:
   ```bash
   pm2 start npm --name "tiny-cloud-nursery" -- start
   ```

### Option 2: Shared Hosting (with Node.js support)

1. Use the Node.js selector in the Hostinger panel.
2. Upload the files via FTP or Git.
3. Run `npm install` and `npm run build` via the terminal provided in the panel.
4. Set the startup file to `.next/standalone/server.js` (if using standalone output) or use the Hostinger Node.js manager.

## Technologies

- **Framework**: [Next.js](https://nextjs.org/)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **Database**: [Prisma](https://www.prisma.io/) with PostgreSQL
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Components**: [Radix UI](https://www.radix-ui.com/) & [Shadcn/UI](https://ui.shadcn.com/)
- **Storage**: [AWS S3](https://aws.amazon.com/s3/)
