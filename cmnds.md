# 1️⃣ Make sure you are in the project root directory
cd "d:\Github push projects\FITLEE\FITLEE\project"

# 2️⃣ (Optional) Remove any existing .git folder to start fresh
# rm -rf .git   # Windows PowerShell: Remove-Item -Recurse -Force .git

# 3️⃣ Initialise a brand‑new Git repository
git init

# 4️⃣ Add every file to the index
git add .

# 5️⃣ Create the first commit (feel free to change the message)
git commit -m "Initial commit – replace remote with local project"

# 6️⃣ Add the remote repository (replace with your own URL if needed)
git remote add origin https://github.com/SHIVASANJAY2007/FitLee.git

# 7️⃣ Force‑push the commit, overwriting the remote's current contents
#    This will delete the existing history on the remote.
git push -u origin --force HEAD:main   # use `master` if the remote default is master
