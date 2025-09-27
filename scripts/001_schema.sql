-- Organizations and profiles are optional for now. Keeping single-tenant demo.
-- Products
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null,
  name text not null,
  category text,
  unit_cost numeric(10,2) default 0,
  reorder_point int default 0,
  created_at timestamptz default now(),
  created_by uuid
);

-- Warehouses
create table if not exists warehouses (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  created_at timestamptz default now(),
  created_by uuid
);

-- Stock per warehouse
create table if not exists stock_levels (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  warehouse_id uuid references warehouses(id) on delete cascade,
  qty int not null default 0,
  unique(product_id, warehouse_id)
);

-- Stock movements
create table if not exists stock_movements (
  id uuid primary key default gen_random_uuid(),
  product_id uuid references products(id) on delete cascade,
  from_warehouse uuid references warehouses(id),
  to_warehouse uuid references warehouses(id),
  qty int not null,
  kind text check (kind in ('in','out','transfer')) not null,
  reason text,
  created_at timestamptz default now(),
  created_by uuid
);

-- Suppliers
create table if not exists suppliers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  contact_email text,
  phone text,
  created_at timestamptz default now(),
  created_by uuid
);

-- Purchase Orders
create table if not exists purchase_orders (
  id uuid primary key default gen_random_uuid(),
  po_number text unique not null,
  supplier_id uuid references suppliers(id),
  status text check (status in ('draft','awaiting_receipt','received','cancelled')) default 'draft',
  created_at timestamptz default now(),
  created_by uuid
);

create table if not exists purchase_order_items (
  id uuid primary key default gen_random_uuid(),
  po_id uuid references purchase_orders(id) on delete cascade,
  product_id uuid references products(id),
  qty int not null,
  unit_cost numeric(10,2) default 0
);

-- Sales Orders
create table if not exists sales_orders (
  id uuid primary key default gen_random_uuid(),
  so_number text unique not null,
  customer_name text,
  status text check (status in ('draft','picking','shipped','cancelled')) default 'draft',
  created_at timestamptz default now(),
  created_by uuid
);

create table if not exists sales_order_items (
  id uuid primary key default gen_random_uuid(),
  so_id uuid references sales_orders(id) on delete cascade,
  product_id uuid references products(id),
  qty int not null,
  unit_price numeric(10,2) default 0
);

-- Audit logs (basic)
create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor uuid,
  action text not null,
  entity text not null,
  entity_id uuid,
  meta jsonb,
  created_at timestamptz default now()
);

-- Enable RLS
alter table products enable row level security;
alter table warehouses enable row level security;
alter table stock_levels enable row level security;
alter table stock_movements enable row level security;
alter table suppliers enable row level security;
alter table purchase_orders enable row level security;
alter table purchase_order_items enable row level security;
alter table sales_orders enable row level security;
alter table sales_order_items enable row level security;
alter table audit_logs enable row level security;

-- Simple authenticated policies (demo)
do $$
begin
  if not exists (select 1 from pg_policies where policyname = 'products_auth_rw') then
    create policy products_auth_rw on products
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'warehouses_auth_rw') then
    create policy warehouses_auth_rw on warehouses
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'stock_levels_auth_rw') then
    create policy stock_levels_auth_rw on stock_levels
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'stock_movements_auth_rw') then
    create policy stock_movements_auth_rw on stock_movements
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'suppliers_auth_rw') then
    create policy suppliers_auth_rw on suppliers
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'purchase_orders_auth_rw') then
    create policy purchase_orders_auth_rw on purchase_orders
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'purchase_order_items_auth_rw') then
    create policy purchase_order_items_auth_rw on purchase_order_items
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'sales_orders_auth_rw') then
    create policy sales_orders_auth_rw on sales_orders
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'sales_order_items_auth_rw') then
    create policy sales_order_items_auth_rw on sales_order_items
      for all to authenticated using (true) with check (true);
  end if;

  if not exists (select 1 from pg_policies where policyname = 'audit_logs_auth_ro') then
    create policy audit_logs_auth_ro on audit_logs
      for select to authenticated using (true);
  end if;
end$$;
