from kivy.app import App
from kivy.uix.boxlayout import BoxLayout
from kivy.uix.textinput import TextInput
from kivy.uix.button import Button
from kivy.uix.label import Label
from kivy.core.window import Window

class ToplamaApp(App):
    def build(self):
        Window.clearcolor = (0.95, 0.95, 0.97, 1)
        
        layout = BoxLayout(orientation='vertical', padding=30, spacing=15)
        
        # Başlık
        title = Label(
            text='Toplama Uygulaması',
            font_size='24sp',
            color=(0.2, 0.2, 0.4, 1),
            size_hint_y=None,
            height=60
        )
        layout.add_widget(title)
        
        # Birinci sayı
        self.sayi1 = TextInput(
            hint_text='Birinci sayı',
            input_filter='float',
            multiline=False,
            font_size='18sp',
            size_hint_y=None,
            height=60,
            background_color=(1, 1, 1, 1),
            foreground_color=(0.2, 0.2, 0.2, 1)
        )
        layout.add_widget(self.sayi1)
        
        # İkinci sayı
        self.sayi2 = TextInput(
            hint_text='İkinci sayı',
            input_filter='float',
            multiline=False,
            font_size='18sp',
            size_hint_y=None,
            height=60,
            background_color=(1, 1, 1, 1),
            foreground_color=(0.2, 0.2, 0.2, 1)
        )
        layout.add_widget(self.sayi2)
        
        # Butonlar
        button_layout = BoxLayout(size_hint_y=None, height=60, spacing=10)
        
        self.topla_btn = Button(
            text='TOPLA',
            font_size='18sp',
            background_color=(0.27, 0.32, 0.6, 1),
            color=(1, 1, 1, 1)
        )
        self.topla_btn.bind(on_press=self.topla)
        button_layout.add_widget(self.topla_btn)
        
        self.temizle_btn = Button(
            text='TEMİZLE',
            font_size='18sp',
            background_color=(0.6, 0.6, 0.65, 1),
            color=(1, 1, 1, 1)
        )
        self.temizle_btn.bind(on_press=self.temizle)
        button_layout.add_widget(self.temizle_btn)
        
        layout.add_widget(button_layout)
        
        # Sonuç
        self.sonuc_label = Label(
            text='Sonuç: ',
            font_size='28sp',
            color=(0.2, 0.2, 0.4, 1),
            size_hint_y=None,
            height=80
        )
        layout.add_widget(self.sonuc_label)
        
        return layout
    
    def topla(self, instance):
        try:
            s1 = float(self.sayi1.text) if self.sayi1.text else 0
            s2 = float(self.sayi2.text) if self.sayi2.text else 0
            sonuc = s1 + s2
            self.sonuc_label.text = f'Sonuç: {sonuc}'
        except:
            self.sonuc_label.text = 'Geçersiz giriş!'
    
    def temizle(self, instance):
        self.sayi1.text = ''
        self.sayi2.text = ''
        self.sonuc_label.text = 'Sonuç: '

if __name__ == '__main__':
    ToplamaApp().run()
