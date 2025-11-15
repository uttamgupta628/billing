UPDATE invoices 
SET "userId" = (
  CASE (CAST(SUBSTRING(id::text, 1, 1) AS INTEGER) % 3)
    WHEN 0 THEN '7cde90df-c5eb-473c-ae53-e64139a27259'
    WHEN 1 THEN 'f9c819d4-6915-402d-8100-abeeb53987ad'
    ELSE '42f3b3fb-ac00-4bda-b887-5b97b47f40f5'
  END
);