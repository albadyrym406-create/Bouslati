import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://sjsgldmsdtgqelbwvsgl.supabase.co'
const supabaseKey = 'sb_publishable_aa5lDh2273Y7slV0ROXzkA_O0xzgbxn'

export const supabase = createClient(supabaseUrl, supabaseKey)