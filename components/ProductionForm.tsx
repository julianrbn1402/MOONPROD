import React, { useState, useEffect, useCallback, useMemo, FormEvent, ChangeEvent } from 'react';
import { PITS, LOADERS_BY_PIT, PLAN_SPEED_BY_PIT, PLAN_LOADING_TIME_BY_LOADER, PLAN_PRODUCTIVITY_LOADER, PLAN_PRODUCTIVITY_HAULER, PRODUCTIVITY_CONVERSION_BY_DISTANCE } from '../constants';
import { Pit, FormData, LogEntry } from '../types';
import LogTable from './LogTable';

const InputField: React.FC<{ label: string; id: string; children: React.ReactNode }> = ({ label, id, children }) => (
  <div>
    <label htmlFor={id} className="block mb-2 text-sm font-medium text-stone-600">
      {label}
    </label>
    {children}
  </div>
);

const pitColorClasses: Record<Pit, string> = {
  "PIT 13HW": "peer-checked:bg-sky-500 peer-checked:border-sky-600",
  "PIT 24": "peer-checked:bg-emerald-500 peer-checked:border-emerald-600",
  "PIT 19AN": "peer-checked:bg-amber-500 peer-checked:border-amber-600",
  "PIT 19S": "peer-checked:bg-indigo-500 peer-checked:border-indigo-600",
  "PIT 19AS": "peer-checked:bg-rose-500 peer-checked:border-rose-600",
};


const ProductionForm: React.FC = () => {
  const getInitialDateTime = (): string => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  };
  
  const initialFormData: FormData = {
    dateTime: '',
    pitLocation: '',
    unitLoader: '',
    distance: '',
    actualHD: '',
    loadingTime: '',
    travelTime: '',
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [loggedData, setLoggedData] = useState<LogEntry[]>([]);
  const [availableLoaders, setAvailableLoaders] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState('');
  
  const planSpeed = useMemo(() => {
    if (formData.pitLocation) {
        return PLAN_SPEED_BY_PIT[formData.pitLocation];
    }
    return null;
  }, [formData.pitLocation]);

  const ctPlan = useMemo(() => {
    const { distance, pitLocation, unitLoader } = formData;
    
    if (distance && pitLocation && unitLoader) {
      const distanceNum = parseFloat(distance);
      const speed = PLAN_SPEED_BY_PIT[pitLocation];
      const loadingTime = PLAN_LOADING_TIME_BY_LOADER[unitLoader];

      if (!isNaN(distanceNum) && distanceNum > 0 && speed && loadingTime !== undefined) {
        const calculatedCtPlan = (((2 * distanceNum) / speed) * 60) + loadingTime + 0.5;
        return calculatedCtPlan;
      }
    }
    return null;
  }, [formData.distance, formData.pitLocation, formData.unitLoader]);

  const ctActual = useMemo(() => {
    const { loadingTime, travelTime } = formData;
    if (loadingTime && travelTime) {
      const loadingTimeNum = parseFloat(loadingTime);
      const travelTimeNum = parseFloat(travelTime);

      if (!isNaN(loadingTimeNum) && !isNaN(travelTimeNum)) {
        return loadingTimeNum + travelTimeNum;
      }
    }
    return null;
  }, [formData.loadingTime, formData.travelTime]);

  const actualSpeed = useMemo(() => {
    const { distance, travelTime } = formData;
    if (distance && travelTime) {
      const distanceNum = parseFloat(distance);
      const travelTimeNum = parseFloat(travelTime);
      if (!isNaN(distanceNum) && !isNaN(travelTimeNum) && (travelTimeNum - 0.5) > 0) {
        return (2 * distanceNum * 60) / (travelTimeNum - 0.5);
      }
    }
    return null;
  }, [formData.distance, formData.travelTime]);

  const kebutuhanHD = useMemo(() => {
    const { distance, pitLocation, unitLoader } = formData;
    if (distance && pitLocation && unitLoader) {
      const planProductivityLoader = PLAN_PRODUCTIVITY_LOADER[unitLoader];
      const planProductivityHauler = PLAN_PRODUCTIVITY_HAULER[pitLocation];
      const konversiProductivity = PRODUCTIVITY_CONVERSION_BY_DISTANCE[distance]; 

      if (planProductivityLoader && planProductivityHauler && konversiProductivity) {
        const result = planProductivityLoader / (konversiProductivity * planProductivityHauler);
        return result;
      }
    }
    return null;
  }, [formData.distance, formData.pitLocation, formData.unitLoader]);

  const jumlahRitasi = useMemo(() => {
    if (ctActual !== null && ctActual > 0 && formData.actualHD) {
        const actualHDNum = parseFloat(formData.actualHD);
        if (!isNaN(actualHDNum)) {
            return (60 / ctActual) * actualHDNum;
        }
    }
    return null;
  }, [ctActual, formData.actualHD]);

  const matchFactor = useMemo(() => {
    const { actualHD, loadingTime } = formData;
    if (actualHD && loadingTime && ctActual !== null && ctActual > 0) {
      const actualHDNum = parseFloat(actualHD);
      const loadingTimeNum = parseFloat(loadingTime);
      if (!isNaN(actualHDNum) && !isNaN(loadingTimeNum)) {
        return (actualHDNum * loadingTimeNum) / ctActual;
      }
    }
    return null;
  }, [formData.actualHD, formData.loadingTime, ctActual]);

  const prodtyLoader = useMemo(() => {
    if (jumlahRitasi !== null) {
      return jumlahRitasi * 42;
    }
    return null;
  }, [jumlahRitasi]);

  const prodtyHauler = useMemo(() => {
    const { actualHD, distance } = formData;
    const actualHDNum = parseFloat(actualHD);
    const konversiProductivity = PRODUCTIVITY_CONVERSION_BY_DISTANCE[distance];

    if (
      jumlahRitasi !== null &&
      !isNaN(actualHDNum) &&
      actualHDNum > 0 &&
      konversiProductivity
    ) {
      return ((jumlahRitasi / actualHDNum) * 42) / konversiProductivity;
    }
    return null;
  }, [jumlahRitasi, formData.actualHD, formData.distance]);

  const planProdtyLoader = useMemo(() => {
    const { unitLoader } = formData;
    if (unitLoader && PLAN_PRODUCTIVITY_LOADER[unitLoader]) {
        return PLAN_PRODUCTIVITY_LOADER[unitLoader];
    }
    return null;
  }, [formData.unitLoader]);

  const planProdtyHauler = useMemo(() => {
      const { pitLocation } = formData;
      if (pitLocation && PLAN_PRODUCTIVITY_HAULER[pitLocation]) {
          return PLAN_PRODUCTIVITY_HAULER[pitLocation];
      }
      return null;
  }, [formData.pitLocation]);


  useEffect(() => {
    setFormData((prev) => ({ ...prev, dateTime: getInitialDateTime() }));
  }, []);

  const handlePitChange = useCallback((newPit: Pit) => {
    setFormData(prev => ({
      ...prev,
      pitLocation: newPit,
      unitLoader: '',
    }));
    setAvailableLoaders(newPit ? LOADERS_BY_PIT[newPit] : []);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage('');

    const newLogEntry: LogEntry = {
      id: new Date().toISOString(),
      ...formData,
      planSpeed,
      actualSpeed,
      ctPlan,
      ctActual,
      kebutuhanHD,
      jumlahRitasi,
      matchFactor,
      prodtyLoader,
      prodtyHauler,
      planProdtyLoader,
      planProdtyHauler,
    };
    
    setTimeout(() => {
      setLoggedData(prev => [newLogEntry, ...prev]);
      setIsSubmitting(false);
      setSubmissionMessage('Data successfully logged!');
      setFormData({...initialFormData, dateTime: getInitialDateTime()});
      setAvailableLoaders([]);
      
      setTimeout(() => setSubmissionMessage(''), 3000);
    }, 500);
  };

  const inputStyles = "bg-white border border-stone-300 text-stone-900 text-sm rounded-lg focus:ring-yellow-500 focus:border-yellow-500 block w-full p-2.5 placeholder-stone-400";
  const resultStyles = "bg-yellow-200 border border-yellow-300 text-stone-900 text-xl font-mono font-bold rounded-lg block w-full p-3 text-center tracking-widest";

  return (
    <>
      <div className="bg-yellow-100 p-6 sm:p-8 rounded-lg shadow-2xl shadow-yellow-300/50 fade-in-up">
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField label="Waktu dan Tanggal" id="dateTime">
            <input
              type="datetime-local"
              id="dateTime"
              value={formData.dateTime}
              onChange={handleInputChange}
              className={inputStyles}
              required
            />
          </InputField>

          <InputField label="Lokasi Pit" id="pitLocation">
             <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-3">
                {PITS.map((pit) => (
                    <div key={pit} className="flex-1 min-w-[calc(50%-0.25rem)] sm:min-w-0">
                        <input
                            type="radio"
                            id={`pit-${pit}`}
                            name="pitLocation"
                            value={pit}
                            checked={formData.pitLocation === pit}
                            onChange={() => handlePitChange(pit)}
                            className="hidden peer"
                            required
                        />
                        <label
                            htmlFor={`pit-${pit}`}
                            className={`inline-flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-center text-stone-600 bg-white border border-stone-300 rounded-lg cursor-pointer hover:bg-yellow-100 hover:text-stone-800 peer-checked:text-white peer-checked:font-bold transition-all duration-200 ${pitColorClasses[pit]}`}
                        >
                            {pit}
                        </label>
                    </div>
                ))}
            </div>
          </InputField>

          <InputField label="Unit Loader" id="unitLoader">
            <select
              id="unitLoader"
              value={formData.unitLoader}
              onChange={handleInputChange}
              disabled={!formData.pitLocation || availableLoaders.length === 0}
              className={`${inputStyles} disabled:bg-stone-200/50 disabled:cursor-not-allowed`}
              required
            >
              <option value="">
                {formData.pitLocation ? 'Pilih Unit Loader' : 'Pilih Lokasi Pit terlebih dahulu'}
              </option>
              {availableLoaders.map((loader) => (
                <option key={loader} value={loader}>
                  {loader}
                </option>
              ))}
            </select>
          </InputField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <InputField label="Jarak (KM)" id="distance">
                  <input
                      type="number"
                      id="distance"
                      value={formData.distance}
                      onChange={handleInputChange}
                      className={inputStyles}
                      placeholder="Contoh: 1.5"
                      required
                      min="0.1"
                      step="0.1"
                  />
              </InputField>

              <InputField label="Jumlah HD Aktual (Unit)" id="actualHD">
                  <input
                      type="number"
                      id="actualHD"
                      value={formData.actualHD}
                      onChange={handleInputChange}
                      className={inputStyles}
                      placeholder="Contoh: 5"
                      required
                      min="0"
                      step="1"
                  />
              </InputField>

              <InputField label="Loading Time (Menit)" id="loadingTime">
                  <input
                      type="number"
                      id="loadingTime"
                      value={formData.loadingTime}
                      onChange={handleInputChange}
                      className={inputStyles}
                      placeholder="Contoh: 3.5"
                      required
                      min="0"
                      step="0.1"
                  />
              </InputField>

              <InputField label="Waktu HD Travel Bolak-Balik (Menit)" id="travelTime">
                   <input
                      type="number"
                      id="travelTime"
                      value={formData.travelTime}
                      onChange={handleInputChange}
                      className={inputStyles}
                      placeholder="Contoh: 10"
                      required
                      min="0"
                      step="0.1"
                  />
              </InputField>
          </div>
          
          <div className="border-t border-yellow-300 my-6"></div>
          <h3 className="text-xl font-semibold text-stone-800 mb-4 text-center">Hasil Kalkulasi</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Plan Speed (KM/H)
              </label>
              <div id="planSpeed" className={resultStyles} aria-live="polite">
                  {planSpeed !== null ? planSpeed.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Actual Speed (KM/H)
              </label>
              <div id="actualSpeed" className={resultStyles} aria-live="polite">
                  {actualSpeed !== null ? actualSpeed.toFixed(2) : '-'}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  CT Plan (Menit)
              </label>
              <div id="ctPlan" className={resultStyles} aria-live="polite">
                  {ctPlan !== null ? ctPlan.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  CT Aktual (Menit)
              </label>
              <div id="ctActual" className={resultStyles} aria-live="polite">
                  {ctActual !== null ? ctActual.toFixed(2) : '-'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Kebutuhan HD (Unit)
              </label>
              <div id="kebutuhanHD" className={resultStyles} aria-live="polite">
                  {kebutuhanHD !== null ? kebutuhanHD.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Jumlah HD Aktual (Unit)
              </label>
              <div id="actualHDDisplay" className={resultStyles} aria-live="polite">
                  {formData.actualHD || '-'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Jumlah Ritasi
              </label>
              <div id="jumlahRitasi" className={resultStyles} aria-live="polite">
                  {jumlahRitasi !== null ? jumlahRitasi.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Match Factor (Mikro)
              </label>
              <div id="matchFactor" className={resultStyles} aria-live="polite">
                  {matchFactor !== null ? matchFactor.toFixed(2) : '-'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Prodty Loader (bcm/jam)
              </label>
              <div id="prodtyLoader" className={resultStyles} aria-live="polite">
                  {prodtyLoader !== null ? prodtyLoader.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Prodty Hauler (bcm/jam)
              </label>
              <div id="prodtyHauler" className={resultStyles} aria-live="polite">
                  {prodtyHauler !== null ? prodtyHauler.toFixed(2) : '-'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Plan Prodty Loader (bcm/jam)
              </label>
              <div id="planProdtyLoader" className={resultStyles} aria-live="polite">
                  {planProdtyLoader !== null ? planProdtyLoader.toFixed(2) : '-'}
              </div>
            </div>
            <div>
              <label className="block mb-2 text-sm font-medium text-stone-600">
                  Plan Prodty Hauler (bcm/jam)
              </label>
              <div id="planProdtyHauler" className={resultStyles} aria-live="polite">
                  {planProdtyHauler !== null ? planProdtyHauler.toFixed(2) : '-'}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full text-white bg-stone-700 hover:bg-stone-800 focus:ring-4 focus:outline-none focus:ring-stone-400 font-bold rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200 hover:scale-105 disabled:bg-stone-400 disabled:text-stone-600 disabled:cursor-wait disabled:scale-100"
          >
            {isSubmitting ? 'Logging Data...' : 'Submit'}
          </button>

          {submissionMessage && (
            <p className="text-center text-stone-700 font-medium mt-4">{submissionMessage}</p>
          )}
        </form>
      </div>

      <LogTable data={loggedData} />
    </>
  );
};

export default ProductionForm;