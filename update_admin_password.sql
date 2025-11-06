-- ============================================
-- UPDATE ADMIN PASSWORD
-- ============================================
-- New Password: 010101
-- Date: October 14, 2025
-- ============================================

USE DBMS;

-- Update admin password to '010101'
UPDATE Admin 
SET password = '$2b$10$Vear0rwqPeegDeEmWKBkUe40qI17ViWZHk8pa3HM3VvTQ8BWHsLBi'
WHERE email = 'admin@gmail.com';

-- Verify the update
SELECT 
    admin_id, 
    fname, 
    lname, 
    email, 
    role,
    'Password updated to: 010101' AS status
FROM Admin 
WHERE email = 'admin@gmail.com';

-- Summary
SELECT 'Admin password successfully changed to: 010101' AS Result;
