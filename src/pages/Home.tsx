import { Link } from 'react-router-dom'
import { ArrowLeftRight, Scale, Settings } from 'lucide-react'
import { ActionSplit, Frame, Header, SectionLabel, Tag, TextLink } from '../components/ui'

export default function Home() {
  return (
    <Frame nav>
      <Header
        label="Sổ quỹ đoàn"
        title="CISV Delegation Finance"
        right={
          <div className="flex items-center gap-2">
            <Tag variant="neutral">Cloud Only</Tag>
            <Link to="/settings" className="w-11 h-11 -mr-3 flex items-center justify-center text-ink" aria-label="Cài đặt"><Settings size={20} /></Link>
          </div>
        }
      />
      
      <div className="px-5 py-8 text-center">
        <div className="text-[16px] text-neutral-700 mb-6">
          <p>Ứng dụng cloud-only - không có dữ liệu lưu cục bộ</p>
          <p className="mt-2">Tất cả dữ liệu được truy vấn trực tiếp từ Supabase</p>
        </div>
        
        <div className="bg-surface p-5 rounded-lg border border-divider">
          <p className="text-[14px] text-neutral-700 mb-4">
            <strong>Lưu ý:</strong> Ứng dụng hiện tại chỉ hỗ trợ truy vấn dữ liệu từ Server.
          </p>
          <p className="text-[14px] text-neutral-700">
            Các chức năng chủ yếu bao gồm: 
            <br />- Xem tổng quan đoàn
            <br />- Xem các khoản chi
            <br />- Xem quyết toán tạm tính
          </p>
        </div>
        
        <div className="mt-8">
          <ActionSplit items={[
            { label: 'Đổi tiền', icon: ArrowLeftRight, to: '/exchange' },
            { label: 'Kiểm két', icon: Scale, to: '/count' }
          ]} />
        </div>
        
        <div className="mt-8 text-center">
          <TextLink to="/members">Quyết toán & thành viên</TextLink>
          <TextLink to="/share">Chia sẻ cho phụ huynh</TextLink>
          <TextLink to="/add?type=income">Ghi tiền phụ huynh gửi</TextLink>
        </div>
      </div>
    </Frame>
  )
}