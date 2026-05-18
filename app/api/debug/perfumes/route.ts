import { createAdminClient } from '@/lib/supabase/admin'
import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    // Test with regular client
    console.log('=== TEST 1: Regular Client ===')
    const supabase = await createClient()

    const { data: { user }, error: userError } = await supabase.auth.getUser()
    console.log('👤 User:', user?.email || 'No user')
    if (userError) console.error('❌ User error:', userError)

    const { count, error: countError } = await supabase
      .from('perfumes')
      .select('*', { count: 'exact', head: true })

    console.log('📊 Regular client - Count result:', count)
    if (countError) console.error('❌ Count error:', countError?.message)

    // Test with admin client
    console.log('\n=== TEST 2: Admin Client ===')
    const adminClient = createAdminClient()
    
    if (!adminClient) {
      console.log('❌ Admin client is null')
      return NextResponse.json({
        error: 'Admin client failed to initialize',
        adminClientExists: false
      }, { status: 500 })
    }

    const { count: adminCount, error: adminCountError } = await adminClient
      .from('perfumes')
      .select('*', { count: 'exact', head: true })

    console.log('📊 Admin client - Count result:', adminCount)
    if (adminCountError) console.error('❌ Admin count error:', adminCountError?.message)

    const { data: adminPerfumes, error: adminPerfumesError } = await adminClient
      .from('perfumes')
      .select('id, name, price')
      .limit(3)

    console.log('🔍 Admin client - Perfumes:', adminPerfumes?.length || 0)
    if (adminPerfumesError) console.error('❌ Admin perfumes error:', adminPerfumesError?.message)

    return NextResponse.json({
      regularClient: {
        count,
        countError: countError?.message,
      },
      adminClient: {
        count: adminCount,
        perfumesCount: adminPerfumes?.length || 0,
        countError: adminCountError?.message,
        perfumesError: adminPerfumesError?.message,
        firstPerfume: adminPerfumes?.[0]
      }
    })
  } catch (err: any) {
    console.error('❌ Exception:', err.message)
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

