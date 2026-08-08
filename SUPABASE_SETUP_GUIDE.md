# Supabase Connection Issue - Fix Guide

## 🔴 Problem
**Error:** `TypeError: Failed to fetch`

This means the Supabase client cannot connect to your database.

---

## ✅ Solution: Get the Correct API Key

### Step 1: Go to Supabase Dashboard
1. Open your browser
2. Go to: https://supabase.com/dashboard
3. Select your project: `frvgpqqgqzikfunxsmahn`

### Step 2: Get the Anon Public Key
1. Click **Settings** (gear icon in sidebar)
2. Click **API** under Project Settings
3. Look for **Project API keys** section
4. Find the key labeled: **`anon` `public`**
5. Click **Copy** button next to it

**The key should:**
- Start with `eyJ`
- Be VERY long (hundreds of characters)
- Look like: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZydmdwcXFncXppa2Z1bnhzbWFobiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzM2Nzg2MDAwLCJleHAiOjIwNTIzNjIwMDB9...`

### Step 3: Update `.env.local`
1. Open: `C:\Users\HP\OneDrive\Desktop\screentime-storytelling\.env.local`
2. Replace with:

```env
NEXT_PUBLIC_SUPABASE_URL=https://frvgpqqgqzikfunxsmahn.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZydmdwcXFncXppa2Z1bnhzbWFobiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzM2Nzg2MDAwLCJleHAiOjIwNTIzNjIwMDB9...
```

*(Replace the key with the FULL key you copied from Supabase)*

### Step 4: Restart Dev Server
```bash
# Stop the current server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

### Step 5: Test Again
Visit: http://localhost:3001/test-db

---

## 📋 Your Current Configuration

**Current URL:** `https://frvgpqqgqzikfunxsmahn.supabase.co` ✅ (Looks correct)

**Current Key:** `sb_publishable_l7gdhynSqe_l4wC9nY83og_-FxuwtDv` ❌ (Wrong format)

**Expected Key Format:** Should start with `eyJ` and be 200+ characters long

---

## 🔍 Additional Checks

### Check if Table Exists
1. Go to Supabase Dashboard
2. Click **Table Editor** in sidebar
3. Look for table named: **`participants`**
4. If it doesn't exist, create it:
   ```sql
   CREATE TABLE participants (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     full_name TEXT NOT NULL,
     email TEXT NOT NULL UNIQUE,
     created_at TIMESTAMPTZ DEFAULT NOW()
   );
   ```

### Check Row Level Security (RLS)
1. In Table Editor, click on `participants` table
2. Click **RLS** tab
3. If RLS is enabled, add this policy:
   ```sql
   -- Allow anonymous users to read
   CREATE POLICY "Enable read access for all users"
   ON participants FOR SELECT
   TO anon
   USING (true);
   ```

---

## 🧪 After Fixing

Once you update the API key and restart the server, you should see:

✅ **"Connected successfully!"**

If you still have issues:
1. Check browser console (F12) for detailed errors
2. Verify the URL matches your Supabase project
3. Make sure you copied the **anon public** key (not service_role)
4. Check if your network/firewall is blocking Supabase

---

## 📝 Summary

**The issue:** Your current API key format is incorrect

**The fix:** Copy the correct "anon public" key from Supabase Dashboard → Settings → API

**Next step:** Update `.env.local`, restart server, test again
