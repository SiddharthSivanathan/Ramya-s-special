CREATE TABLE IF NOT EXISTS enquiries (
  id             bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at     timestamptz NOT NULL DEFAULT now(),
  kind           text NOT NULL CHECK (kind IN ('business', 'contact')),
  lang           text NOT NULL CHECK (lang IN ('en', 'ta')),
  full_name      text NOT NULL,
  mobile         text NOT NULL,
  email          text NOT NULL,
  business_name  text,
  state          text,
  city           text,
  business_type  text,
  order_quantity text,
  message        text
);
CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);
