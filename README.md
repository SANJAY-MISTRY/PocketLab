# 🧪 PocketLab - Laboratory Helper App

A comprehensive mobile application designed for scientists, researchers, and laboratory professionals. PocketLab provides essential tools and references for daily laboratory work, featuring a modern dark theme UI with intuitive navigation and a beautiful custom logo.

## 🎨 **Brand Identity**

### **Logo Design**
PocketLab features a custom-designed SVG logo that embodies the essence of laboratory science:

- **🧪 Flask Symbol**: Central laboratory flask with bubbling liquid
- **🧬 Scientific Elements**: DNA helix and atomic symbols
- **📏 Measurement Marks**: Laboratory precision indicators  
- **💚 Green Gradient**: Professional scientific color scheme
- **⚫ Dark Background**: Matches the app's dark theme

The logo is implemented as a scalable SVG component and used throughout the app:
- **Drawer Navigation**: Header logo with app branding
- **Home Screen**: Header with logo and tagline
- **App Icon**: Simplified version for device icons
- **Splash Screen**: Loading screen branding

## ✨ Features

### 🏠 Dashboard
- Modern card-based interface with organized sections
- Quick access to all laboratory tools
- Beautiful dark theme with colorful accent icons
- Responsive design for different screen sizes
- Custom logo integration in header

### 🔢 Calculators
- **Dilution Calculator**: Calculate stock solution volumes with unit conversions
- **Molarity Calculator**: Determine mass needed for solutions with periodic table integration
- **Buffer Preparation Calculator**: Plan buffer preparations
- **Mastermix Calculator**: Calculate PCR mastermix components
- **Unit Conversion Calculator**: Convert between different units

### ⏱️ **Enhanced Timer System**
- **Timer Mode**: Multiple experiment timers with color-coded cards
- **Stopwatch Mode**: Precision timing with large display
- **Counter Mode**: Laboratory counting with automatic averages
- **Visual Feedback**: Smooth animations and progress indicators
- **Multi-functional**: Run multiple timers simultaneously

### 📖 Protocols
- Step-by-step laboratory protocols
- Categories: Molecular Biology, Protein Analysis, Cell Biology, General Lab
- Interactive step navigation with progress tracking
- Materials lists and detailed instructions
- Protocols include: DNA Extraction, PCR Setup, Western Blot, Cell Culture, Buffer Preparation

### 📊 **Enhanced References & Tables**
- **DNA**: Ladders, Agarose percentages, Purity ratios
- **RNA**: Ladders, Ribosomal RNA sizes, Codon wheel
- **Protein**: Ladders, SDS-PAGE gels, Fluorochromes
- **Conversions**: Culture dishes, Cell sizes, Centrifuge settings
- **Extras**: Utilities, Fun lab items (Music & Unicorns!)
- **Hierarchical Navigation**: Category → Subcategory → Data tables

### 📚 Formula Library
- **Chemistry**: Molarity, dilution, pH, Beer-Lambert law
- **Biology**: Cell density, protein concentration, PCR efficiency
- **Physics**: Centrifugal force, wavelength-energy relationships
- **Statistics**: Standard deviation, correlation, regression
- Interactive formula viewer with variable explanations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd PocketLab
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install Expo CLI globally (if not already installed)**
   ```bash
   npm install -g @expo/cli
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   # or
   expo start
   ```

5. **Run on device/simulator**
   - **iOS**: Press `i` in the terminal or scan QR code with Expo Go app
   - **Android**: Press `a` in the terminal or scan QR code with Expo Go app
   - **Web**: Press `w` in the terminal

## 📱 App Structure

```
PocketLab/
├── App.js                          # Main app entry point with navigation
├── app.json                        # App configuration and branding
├── package.json                    # Dependencies and scripts
├── app/
│   ├── components/
│   │   ├── CustomDrawerContent.js  # Custom drawer navigation
│   │   ├── PocketLabLogo.js        # Main logo component
│   │   └── AppIcon.js              # App icon component
│   └── screens/
│       ├── HomeScreen.js           # Dashboard with feature cards
│       ├── CalculatorsScreen.js    # Calculator selection menu
│       ├── DilutionCalculatorScreen.js
│       ├── MolarityCalculatorScreen.js
│       ├── BufferPrepCalculatorScreen.js
│       ├── MastermixCalculatorScreen.js
│       ├── UnitConversionCalculatorScreen.js
│       ├── TimersScreen.js         # Enhanced timer system
│       ├── ProtocolsScreen.js      # Laboratory protocols
│       ├── ReferencesScreen.js     # Scientific reference tables
│       └── FormulasScreen.js       # Formula library
└── README.md
```

## 🎨 **Design Features**

### **Visual Identity**
- **Custom Logo**: Professional laboratory flask design
- **Dark Theme**: Easy on the eyes for long laboratory sessions
- **Modern UI**: Card-based layout with rounded corners and shadows
- **Color-Coded**: Each section has its own accent color for easy identification
- **Professional Icons**: Scientific-themed icons throughout
- **Smooth Navigation**: Drawer navigation with organized sections

### **Enhanced User Experience**
- **Responsive**: Works on phones and tablets
- **Touch Feedback**: Visual feedback on interactions
- **Smooth Animations**: Button press animations and transitions
- **Consistent Branding**: Logo integration throughout the app
- **Professional Typography**: Clear hierarchy and readability

## 🧮 Calculator Features

### Dilution Calculator
- Supports multiple concentration units (M, mM, μM, nM, %)
- Multiple volume units (L, mL, μL)
- Automatic unit conversion
- Real-time calculation with validation

### Molarity Calculator
- Integrated periodic table for common compounds
- Mass calculation in appropriate units (g, mg, μg)
- Moles calculation
- Quick compound selection

### Unit Converter
- Temperature (°C, °F, K)
- Volume (L, mL, μL)
- Mass (g, mg, μg)
- Concentration (M, mM, μM)
- Pressure and energy conversions

## ⏱️ **Timer System Features**

### **Three Functional Modes:**
- **Timer Mode**: Multiple experiment timers with color-coded cards
- **Stopwatch Mode**: Clean, centered stopwatch with precision timing
- **Counter Mode**: Laboratory counting tool with automatic averages

### **Advanced Functionality:**
- **Multiple Timers**: Run several timers simultaneously
- **Custom Names**: Label timers for different experiments
- **Visual Progress**: Progress bars and color coding
- **Notifications**: Alert when timers complete
- **Easy Controls**: Large, touch-friendly buttons

## 📊 **Reference System**

### **Comprehensive Categories:**
- **DNA**: Ladders, Agarose percentages, Purity indicators
- **RNA**: Ladders, Ribosomal sizes, Codon information
- **Protein**: Ladders, SDS-PAGE data, Fluorochrome properties
- **Conversions**: Culture dishes, Cell sizes, Centrifuge settings
- **Extras**: Utilities and fun laboratory elements

### **Modern Interface:**
- **Large Cards**: Prominent, easy-to-tap interface
- **Hierarchical Data**: Organized category system
- **Professional Content**: Real laboratory reference information
- **Smooth Navigation**: Intuitive modal-based browsing

## 🔬 Scientific Accuracy

All formulas, constants, and reference data have been carefully verified against standard scientific sources. The app is designed to provide accurate calculations for real laboratory work.

## 🛠️ Development

### Adding New Features
1. Create new screen components in `app/screens/`
2. Add navigation routes in `App.js`
3. Update drawer navigation in `CustomDrawerContent.js`
4. Follow existing design patterns for consistency

### Logo Usage
- Use `PocketLabLogo` component for in-app branding
- Use `AppIcon` component for app icons and larger displays
- Both components are scalable and customizable

### Customization
- Colors can be modified in individual screen styles
- Icons can be changed using Expo vector icons
- Logo can be customized by modifying the SVG components
- Add new calculators by following existing patterns

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support or questions, please open an issue in the repository.

---

**Built with ❤️ for the scientific community**

*PocketLab - Your essential laboratory companion*
