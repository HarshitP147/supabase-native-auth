import AsyncStorage from '@react-native-async-storage/async-storage'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://bizsqizzjcwbblhnedlo.supabase.co"
const supabasePublishableKey = "sb_publishable_Yr5r48VOyezKT4qXnHq60g_nHOLZyF5"

export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
})