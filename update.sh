#!/bin/bash
psql -U postgres -d invoicedb << 'EOF'
UPDATE invoices SET "userId" = '7cde90df-c5eb-473c-ae53-e64139a27259' WHERE id IN (SELECT id FROM invoices LIMIT 17);
UPDATE invoices SET "userId" = 'f9c819d4-6915-402d-8100-abeeb53987ad' WHERE "userId" != '7cde90df-c5eb-473c-ae53-e64139a27259' AND id IN (SELECT id FROM invoices WHERE "userId" != '7cde90df-c5eb-473c-ae53-e64139a27259' LIMIT 17);
UPDATE invoices SET "userId" = '42f3b3fb-ac00-4bda-b887-5b97b47f40f5' WHERE "userId" NOT IN ('7cde90df-c5eb-473c-ae53-e64139a27259', 'f9c819d4-6915-402d-8100-abeeb53987ad');
SELECT COUNT(*) as count, "userId" FROM invoices GROUP BY "userId";
EOF