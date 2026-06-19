import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, FileText, ImageIcon, CheckCircle, Trash2, ShieldAlert, Sparkles, Plus, AlertCircle } from 'lucide-react';
import { UploadedAsset } from '../types';
import { INITIAL_ASSETS } from '../data';

interface UploadViewProps {
  assets: UploadedAsset[];
  onAddAsset: (asset: UploadedAsset) => void;
  onDeleteAsset: (id: string) => void;
}

export default function UploadView({ assets, onAddAsset, onDeleteAsset }: UploadViewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadingAsset, setUploadingAsset] = useState<{ name: string; progress: number } | null>(null);
  const [selectedRole, setSelectedRole] = useState('wireframe');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ready presets so user can preview uploading with one click
  const presetMockFiles = [
    { name: 'survey_results_delight_index.pdf', size: '2.4 MB', type: 'application/pdf', role: 'feedback_sketch' },
    { name: 'curated_restaurant_menu_upgrades.xlsx', size: '1.1 MB', type: 'application/vnd.ms-excel', role: 'menu_spreadsheet' },
    { name: 'high_fidelity_order_tracking_prototypes.png', size: '4.8 MB', type: 'image/png', role: 'wireframe' }
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setErrorMsg('');
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    if (e.target.files && e.target.files[0]) {
      processSelectedFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  // Shared file intake pipeline logic with real-time UI animation
  const processSelectedFile = (file: File) => {
    if (file.size > 20 * 1024 * 1024) {
      setErrorMsg('Files must shrink below 20MB for immediate redesign processing');
      return;
    }

    animateUpload(file.name, file.size, file.type, selectedRole);
  };

  const animateUpload = (name: string, sizeInBytes: number, type: string, role: string) => {
    // Format size
    const sizeStr = sizeInBytes > 1024 * 1024 
      ? `${(sizeInBytes / (1024 * 1024)).toFixed(1)} MB` 
      : `${(sizeInBytes / 1024).toFixed(0)} KB`;
    
    setUploadingAsset({ name, progress: 0 });

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 15) + 10;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Timeout to simulate processing finalized state
        setTimeout(() => {
          const newAsset: UploadedAsset = {
            id: `as_${Math.random().toString(36).substr(2, 9)}`,
            name,
            size: sizeStr,
            type,
            progress: 100,
            status: 'completed',
            role,
            timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16)
          };
          onAddAsset(newAsset);
          setUploadingAsset(null);
        }, 400);
      } else {
        setUploadingAsset({ name, progress: currentProgress });
      }
    }, 120);
  };

  // Helper file icons mapper
  const getFileIcon = (fileRole: string) => {
    switch (fileRole) {
      case 'wireframe':
      case 'screenshot':
        return <ImageIcon className="w-4 h-4 text-neutral-600" />;
      default:
        return <FileText className="w-4 h-4 text-neutral-600" />;
    }
  };

  return (
    <div id="upload-view-container" className="space-y-8 py-4">
      {/* Intro Header */}
      <div className="max-w-xl">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-100 border border-neutral-200/60 rounded-full text-[11px] font-medium text-neutral-600 tracking-wider uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
          Prototyping Asset Vault
        </span>
        <h1 className="text-3xl font-extrabold font-display tracking-tight text-neutral-900">
          Redesign Upload Portal
        </h1>
        <p className="text-sm text-neutral-500 mt-1.5 leading-relaxed">
          Submit wireframe PNGs, culinary Excel spreadsheets, or customer experience Figma files to test our redesigned layout rendering structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Upload Controllers */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* File role selection settings */}
          <div className="bg-white p-5 rounded-2.5xl border border-neutral-100/80 space-y-3">
            <label className="block text-xs font-bold text-neutral-700 uppercase tracking-widest">
              Design Context Classification
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'wireframe', label: 'Wireframes / UI' },
                { id: 'feedback_sketch', label: 'UX Feedback' },
                { id: 'menu_spreadsheet', label: 'Menu Lists' },
                { id: 'screenshot', label: 'Design Inbound' },
              ].map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium cursor-pointer transition-all ${
                    selectedRole === role.id
                      ? 'border-neutral-950 bg-neutral-950 text-white'
                      : 'border-neutral-200 bg-neutral-50 hover:bg-neutral-100 text-neutral-600'
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Upload Dropzone Frame */}
          <div
            id="drag-drop-zone"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-3xl p-8 text-center transition-all cursor-pointer bg-white ${
              isDragging
                ? 'border-neutral-900 bg-neutral-50/50 scale-[0.99] shadow-inner'
                : 'border-neutral-200 hover:border-neutral-400'
            }`}
            onClick={triggerFileInput}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />

            <div className="max-w-sm mx-auto space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-neutral-100 border border-neutral-200/50 flex items-center justify-center text-neutral-600">
                <Upload className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-sm font-semibold text-neutral-900">
                  Drag and drop files here
                </p>
                <p className="text-xs text-neutral-400 mt-1">
                  Or click to browse from local computer storage
                </p>
              </div>
              <div className="text-[10px] text-neutral-400 font-mono">
                Supports PNG, JPG, Sketch, PDF, and XLSX up to 20MB.
              </div>
            </div>
          </div>

          {/* Preset templates for rapid evaluation */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-500 uppercase tracking-widest font-mono">
              Don't have files on hand? Click to upload demo assets:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {presetMockFiles.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => animateUpload(preset.name, 1024 * 1024 * (preset.name.length % 3 + 1), preset.type, preset.role)}
                  className="p-3 text-left bg-white hover:bg-neutral-50 rounded-xl border border-neutral-100 flex items-center justify-between text-xs transition-transform hover:-translate-y-0.5 cursor-pointer text-neutral-700 font-medium"
                >
                  <span className="truncate pr-2">{preset.name}</span>
                  <Plus className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Active upload status tracker */}
          <AnimatePresence>
            {uploadingAsset && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="p-5 bg-white border border-neutral-100 rounded-3xl space-y-3 shadow-md"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-neutral-900 truncate">
                    Uploading: {uploadingAsset.name}
                  </span>
                  <span className="font-mono text-neutral-600">
                    {uploadingAsset.progress}%
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="h-1.5 w-full bg-neutral-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-neutral-950 rounded-full"
                    style={{ width: `${uploadingAsset.progress}%` }}
                    transition={{ ease: 'easeOut' }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {errorMsg && (
            <div className="p-4 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

        </div>

        {/* Right Side: Uploaded Registry History */}
        <div id="upload-history" className="lg:col-span-5">
          <div className="bg-white border border-neutral-100 rounded-3xl p-6.5 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-700 pb-3 border-b border-neutral-50">
              Redesigned Vault Files ({assets.length})
            </h2>

            {assets.length === 0 ? (
              <div className="text-center py-16 text-neutral-400 space-y-2">
                <FileText className="w-8 h-8 text-neutral-200 mx-auto" />
                <p className="text-xs">No active design files in session yet.</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[460px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {assets.map((asset) => (
                    <motion.div
                      key={asset.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10 }}
                      className="p-3.5 rounded-2xl border border-neutral-100 hover:border-neutral-300 transition-colors flex items-center justify-between text-xs bg-neutral-50/40"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 bg-white rounded-xl border border-neutral-100 shadow-sm text-neutral-600">
                          {getFileIcon(asset.role)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-neutral-900 truncate pr-1">
                            {asset.name}
                          </p>
                          <div className="flex items-center gap-2 text-[10px] text-neutral-400 mt-1 font-mono">
                            <span className="uppercase text-[9px] font-bold text-neutral-600 bg-neutral-100 px-1 rounded">
                              {asset.role}
                            </span>
                            <span>•</span>
                            <span>{asset.size}</span>
                            <span>•</span>
                            <span>{asset.timestamp}</span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => onDeleteAsset(asset.id)}
                        className="text-neutral-400 hover:text-red-500 hover:bg-red-50/50 p-2 rounded-xl transition-colors cursor-pointer"
                        title="Remove historical asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
