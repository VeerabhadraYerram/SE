-- PRS Seed Data
-- Assumes `USE prs;` has been executed

-- Demo users with bcrypt password hashes (passwords noted in comments)
-- Passwords:
-- admin@prs.com: Admin@123
-- seller@prs.com: Seller@123
-- buyer@prs.com: Buyer@123

INSERT INTO users (name, email, password_hash, role, contact, preferences)
VALUES
  ('Admin User', 'admin@prs.com', '$2b$10$YYvdpgsu9N0zS7RiF83QruQucSyBjcCrcrowTK6Qw4Q50btuEm.Z6', 'admin', '+1-000-000-0000', NULL),
  ('Seller One', 'seller@prs.com', '$2b$10$esfPk75HhJ9MIYrDl.3BLuHV5.tE/xXeufYuTgGNmmdyFcHCXzbY6', 'seller', '+1-111-111-1111', JSON_OBJECT('preferredTypes', JSON_ARRAY('apartment','house'))),
  ('Buyer One', 'buyer@prs.com', '$2b$10$oId8FsDMaP.zbEIsAjH.GuSAxcWxeOIR7CRiRTP8xY4cu4gTwDXBy', 'buyer', '+1-222-222-2222', JSON_OBJECT('budgetMax', 750000, 'locations', JSON_ARRAY('San Francisco','San Jose')));

-- Sample properties owned by Seller One (id will be 2 in fresh DB)
INSERT INTO properties (title, type, location, price, description, amenities, owner_id, status, images)
VALUES
  ('Modern Downtown Apartment', 'apartment', 'San Francisco', 950000.00, '2 bed, 2 bath modern apartment near downtown.', JSON_OBJECT('parking', true, 'gym', true, 'pool', false), 2, 'approved', 'img1.jpg,img2.jpg'),
  ('Cozy Suburban House', 'house', 'San Jose', 850000.00, '3 bed, 2 bath house with backyard.', JSON_OBJECT('garage', true, 'garden', true), 2, 'approved', 'img3.jpg,img4.jpg'),
  ('Commercial Office Space', 'commercial', 'Oakland', 1200000.00, 'Open floor plan office space.', JSON_OBJECT('elevator', true, 'security', true), 2, 'approved', 'img5.jpg');

-- Example recommendations (link buyer to approved properties)
INSERT INTO recommendations (user_id, property_id, score)
VALUES
  (3, 1, 0.92),
  (3, 2, 0.87);

-- Example inquiry by Buyer One
INSERT INTO inquiries (buyer_id, property_id, message, response, status)
VALUES
  (3, 1, 'Is the apartment still available? Can I schedule a visit?', NULL, 'open');
