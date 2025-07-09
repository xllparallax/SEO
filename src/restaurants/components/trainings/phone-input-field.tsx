import { useState, useEffect } from 'react';
import { Label } from '../../../components/ui/input';

interface Country {
  code: string;
  name: string;
  dialCode: string;
  flag: string;
  mask?: string;
}

// Banderas como imágenes PNG de CDN
const countries: Country[] = [
  { code: 'CO', name: 'Colombia', dialCode: '+57', flag: 'https://flagcdn.com/20x15/co.png', mask: '### ### ####' },
  { code: 'MX', name: 'México', dialCode: '+52', flag: 'https://flagcdn.com/20x15/mx.png', mask: '## #### ####' },
  { code: 'AR', name: 'Argentina', dialCode: '+54', flag: 'https://flagcdn.com/20x15/ar.png', mask: '## #### ####' },
  { code: 'PE', name: 'Perú', dialCode: '+51', flag: 'https://flagcdn.com/20x15/pe.png', mask: '### ### ###' },
  { code: 'CL', name: 'Chile', dialCode: '+56', flag: 'https://flagcdn.com/20x15/cl.png', mask: '# #### ####' },
  { code: 'VE', name: 'Venezuela', dialCode: '+58', flag: 'https://flagcdn.com/20x15/ve.png', mask: '### ### ####' },
  { code: 'BR', name: 'Brasil', dialCode: '+55', flag: 'https://flagcdn.com/20x15/br.png', mask: '## ##### ####' },
  { code: 'US', name: 'Estados Unidos', dialCode: '+1', flag: 'https://flagcdn.com/20x15/us.png', mask: '(###) ###-####' },
];

function formatPhoneNumber(value: string, mask: string): string {
  const numbers = value.replace(/\D/g, '');
  let formatted = '';
  let numberIndex = 0;

  for (let i = 0; i < mask.length && numberIndex < numbers.length; i++) {
    if (mask[i] === '#') {
      formatted += numbers[numberIndex];
      numberIndex++;
    } else {
      formatted += mask[i];
    }
  }

  return formatted;
}

export function PhoneInputDropdown({
  value,
  onChange,
  label = "Teléfono"
}: {
  value: string;
  onChange: (val: string) => void;
  label?: string;
}) {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [formattedPhone, setFormattedPhone] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  // Inicializar el valor si viene con código de país
  useEffect(() => {
    if (value) {
      const countryMatch = countries.find(c =>
        value.startsWith(c.dialCode.replace('+', ''))
      );
      if (countryMatch) {
        setSelectedCountry(countryMatch);
        const numberWithoutCode = value.substring(countryMatch.dialCode.length - 1);
        setPhoneNumber(numberWithoutCode);
        if (countryMatch.mask) {
          setFormattedPhone(formatPhoneNumber(numberWithoutCode, countryMatch.mask));
        }
      }
    }
  }, [value]);

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setIsOpen(false);
    const fullNumber = country.dialCode.replace('+', '') + phoneNumber;
    onChange(fullNumber);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value;
    const numbersOnly = inputValue.replace(/\D/g, '');

    setPhoneNumber(numbersOnly);

    if (selectedCountry.mask) {
      setFormattedPhone(formatPhoneNumber(numbersOnly, selectedCountry.mask));
    } else {
      setFormattedPhone(numbersOnly);
    }

    const fullNumber = selectedCountry.dialCode.replace('+', '') + numbersOnly;
    onChange(fullNumber);
  };

  return (
    <div>
      <Label>{label}</Label>

      <div className="flex items-center space-x-2">
        {/* Selector de país */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-400 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <img
              src={selectedCountry.flag}
              alt={`${selectedCountry.name} flag`}
              className="w-5 h-3.5 mr-2"
            />
            <span className="text-gray-700 dark:text-white">{selectedCountry.dialCode}</span>
            <svg
              className="fill-current h-4 w-4 ml-2 text-gray-400"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </button>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 mt-1 w-full bg-white border-gray-300 dark:bg-gray-700 dark:text-white dark:border-gray-700 border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-lg z-20">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleCountrySelect(country)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center space-x-2"
                >
                  <img
                    src={country.flag}
                    alt={`${country.name} flag`}
                    className="w-5 h-3.5"
                  />
                  <span className="text-sm text-gray-500 dark:text-gray-200">
                    {country.code}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input de teléfono */}
        <input
          type="tel"
          value={formattedPhone}
          onChange={handlePhoneChange}
          placeholder={
            selectedCountry.mask?.replace(/#/g, "0") || "Número de teléfono"
          }
          className="w-64 px-3 py-2 rounded-md text-sm focus:outline-none focus:ring-2 dark:bg-gray-700 dark:text-white dark:border-gray-700 border border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
          required
        />
      </div>
    </div>

  );
}