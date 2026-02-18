import { useState } from 'react'
import { Plus, RotateCcw, Calculator } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import './App.css'

function App() {
  const [sayi1, setSayi1] = useState('')
  const [sayi2, setSayi2] = useState('')
  const [sonuc, setSonuc] = useState('')

  const topla = () => {
    const num1 = parseFloat(sayi1) || 0
    const num2 = parseFloat(sayi2) || 0
    setSonuc((num1 + num2).toString())
  }

  const temizle = () => {
    setSayi1('')
    setSayi2('')
    setSonuc('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-t-lg pb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Calculator className="w-6 h-6" />
            </div>
            <CardTitle className="text-2xl font-bold">Toplama Uygulaması</CardTitle>
          </div>
          <p className="text-indigo-100 text-sm mt-2">İki sayıyı toplayın ve sonucu görün</p>
        </CardHeader>
        
        <CardContent className="p-6 space-y-6">
          {/* İlk Sayı Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">1</span>
              Birinci Sayı
            </label>
            <Input
              type="number"
              placeholder="Sayı girin..."
              value={sayi1}
              onChange={(e) => setSayi1(e.target.value)}
              className="h-14 text-lg border-2 border-gray-200 focus:border-indigo-500 focus:ring-indigo-500 rounded-xl transition-all"
            />
          </div>

          {/* Artı İşareti */}
          <div className="flex justify-center">
            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
              <Plus className="w-5 h-5 text-indigo-600" />
            </div>
          </div>

          {/* İkinci Sayı Input */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">2</span>
              İkinci Sayı
            </label>
            <Input
              type="number"
              placeholder="Sayı girin..."
              value={sayi2}
              onChange={(e) => setSayi2(e.target.value)}
              className="h-14 text-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-purple-500 rounded-xl transition-all"
            />
          </div>

          {/* Butonlar */}
          <div className="flex gap-3 pt-2">
            <Button
              onClick={topla}
              className="flex-1 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold text-lg rounded-xl shadow-lg shadow-indigo-200 transition-all hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-5 h-5 mr-2" />
              Topla
            </Button>
            <Button
              onClick={temizle}
              variant="outline"
              className="h-14 px-6 border-2 border-gray-300 hover:bg-gray-100 rounded-xl transition-all"
            >
              <RotateCcw className="w-5 h-5" />
            </Button>
          </div>

          {/* Sonuç Kartı */}
          <div className="mt-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-gray-200">
            <p className="text-sm text-gray-500 mb-2 font-medium">SONUÇ</p>
            <div className="text-4xl font-bold text-gray-800 min-h-[3rem] flex items-center">
              {sonuc || (
                <span className="text-gray-300 text-2xl">Sonuç burada görünecek</span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="fixed bottom-4 text-center text-gray-400 text-sm">
        <p>Android tarzı toplama uygulaması</p>
      </div>
    </div>
  )
}

export default App
