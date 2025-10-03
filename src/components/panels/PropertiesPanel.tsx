import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { Settings, Palette, Code, ChevronDown, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { ActionConfig } from '../../types';

export const PropertiesPanel: React.FC = () => {
  const { selectedComponent, updateComponent, apis } = useAppStore();
  const [activeTab, setActiveTab] = useState<'content' | 'style' | 'actions'>('content');
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['basic', 'general']));

  if (!selectedComponent) {
    return (
      <div className="p-4 h-full flex items-center justify-center text-gray-400">
        <div className="text-center">
          <Settings className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">Select a component to edit its properties</p>
        </div>
      </div>
    );
  }

  const handlePropertyChange = (property: string, value: any) => {
    updateComponent(selectedComponent.id, {
      props: {
        ...selectedComponent.props,
        [property]: value
      }
    });
  };

  const handleStyleChange = (property: string, value: any) => {
    updateComponent(selectedComponent.id, {
      style: {
        ...selectedComponent.style,
        [property]: value
      }
    });
  };

  const handleActionChange = (eventName: string, action: ActionConfig) => {
    updateComponent(selectedComponent.id, {
      events: {
        ...selectedComponent.events,
        [eventName]: action
      }
    });
  };

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const renderColorPicker = (label: string, value: string, onChange: (value: string) => void) => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-white mb-2">{label}</label>
      <div className="flex items-center gap-2">
        <div className="relative">
          <input
            type="color"
            value={value || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="w-10 h-8 border-2 border-gray-600 rounded cursor-pointer bg-gray-700"
          />
        </div>
        <input
          type="text"
          value={value || '#000000'}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
          placeholder="#000000"
        />
      </div>
    </div>
  );

  const renderSection = (title: string, sectionId: string, children: React.ReactNode) => {
    const isExpanded = expandedSections.has(sectionId);
    
    return (
      <div className="mb-4">
        <button
          onClick={() => toggleSection(sectionId)}
          className="flex items-center justify-between w-full p-2 text-left text-sm font-medium text-white hover:bg-gray-700 rounded-lg transition-colors"
        >
          <span>{title}</span>
          {isExpanded ? (
            <ChevronDown className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
        {isExpanded && (
          <div className="mt-2 pl-2">
            {children}
          </div>
        )}
      </div>
    );
  };

  const renderActionEditor = (eventName: string, label: string) => {
    const currentAction = selectedComponent.events?.[eventName] || { type: 'none' };
    
    return (
      <div className="mb-4">
        <label className="block text-sm font-medium text-white mb-2">
          {label}
          <span className="ml-1 px-1 py-0.5 bg-blue-600 text-xs rounded">JS</span>
        </label>
        
        <div className="space-y-2">
          <select
            value={currentAction.type}
            onChange={(e) => handleActionChange(eventName, { ...currentAction, type: e.target.value as any })}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
          >
            <option value="none">No action</option>
            <option value="query">Execute a query</option>
            <option value="js">Execute a JS function</option>
            <option value="navigate">Navigate to</option>
            <option value="alert">Show alert</option>
            <option value="modal">Show modal</option>
            <option value="store">Store value</option>
            <option value="copy">Copy to clipboard</option>
            <option value="download">Download</option>
          </select>
          
          {currentAction.type === 'query' && (
            <select
              value={currentAction.target || ''}
              onChange={(e) => handleActionChange(eventName, { ...currentAction, target: e.target.value })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            >
              <option value="">Select API</option>
              {apis.map(api => (
                <option key={api.id} value={api.id}>{api.name}</option>
              ))}
            </select>
          )}
          
          {currentAction.type === 'js' && (
            <textarea
              value={currentAction.target || ''}
              onChange={(e) => handleActionChange(eventName, { ...currentAction, target: e.target.value })}
              placeholder="// Write your JavaScript code here"
              rows={4}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm font-mono focus:outline-none focus:border-blue-500 resize-none"
            />
          )}
          
          {currentAction.type === 'navigate' && (
            <input
              type="text"
              value={currentAction.target || ''}
              onChange={(e) => handleActionChange(eventName, { ...currentAction, target: e.target.value })}
              placeholder="Enter URL or page name"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          )}
          
          {currentAction.type === 'alert' && (
            <input
              type="text"
              value={currentAction.params?.message || ''}
              onChange={(e) => handleActionChange(eventName, { 
                ...currentAction, 
                params: { ...currentAction.params, message: e.target.value }
              })}
              placeholder="Alert message"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          )}
          
          {currentAction.type === 'store' && (
            <div className="space-y-2">
              <input
                type="text"
                value={currentAction.target || ''}
                onChange={(e) => handleActionChange(eventName, { ...currentAction, target: e.target.value })}
                placeholder="Variable name"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                value={currentAction.params?.value || ''}
                onChange={(e) => handleActionChange(eventName, { 
                  ...currentAction, 
                  params: { ...currentAction.params, value: e.target.value }
                })}
                placeholder="Value to store"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          )}
        </div>
        
        {/* Callbacks */}
        {currentAction.type !== 'none' && (
          <div className="mt-3 pt-3 border-t border-gray-600">
            <div className="text-xs text-gray-400 mb-2">Callbacks</div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">On success</span>
                <button className="text-blue-400 hover:text-blue-300">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-300">On failure</span>
                <button className="text-blue-400 hover:text-blue-300">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderPropertyEditor = (key: string, label: string, type: string, value: any, options?: string[]) => {
    switch (type) {
      case 'text':
      case 'url':
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">{label}</label>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        );
      
      case 'textarea':
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">{label}</label>
            <textarea
              value={value || ''}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              rows={3}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
              placeholder={`Enter ${label.toLowerCase()}`}
            />
          </div>
        );
      
      case 'number':
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">{label}</label>
            <input
              type="number"
              value={value || 0}
              onChange={(e) => handlePropertyChange(key, Number(e.target.value))}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        );
      
      case 'boolean':
        return (
          <div className="mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={value || false}
                onChange={(e) => handlePropertyChange(key, e.target.checked)}
                className="rounded border-gray-500 text-blue-600 focus:ring-blue-500 bg-gray-700"
              />
              <span className="text-sm font-medium text-white">{label}</span>
            </label>
          </div>
        );
      
      case 'select':
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">{label}</label>
            <select
              value={value || ''}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            >
              {options?.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        );
      
      case 'color':
        return renderColorPicker(label, value, (newValue) => handlePropertyChange(key, newValue));
      
      default:
        return (
          <div className="mb-4">
            <label className="block text-sm font-medium text-white mb-2">{label}</label>
            <input
              type="text"
              value={value || ''}
              onChange={(e) => handlePropertyChange(key, e.target.value)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        );
    }
  };

  const renderComponentProperties = () => {
    const { type, props } = selectedComponent;

    switch (type) {
      case 'button':
        return (
          <div className="space-y-4">
            {renderSection('Basic', 'basic', (
              <div>
                {renderPropertyEditor('label', 'Label', 'text', props.label)}
                {renderPropertyEditor('tooltip', 'Tooltip', 'text', props.tooltip)}
              </div>
            ))}
            
            {renderSection('General', 'general', (
              <div>
                {renderPropertyEditor('visible', 'Visible', 'boolean', props.visible)}
                {renderPropertyEditor('disabled', 'Disabled', 'boolean', props.disabled)}
                {renderPropertyEditor('animateLoading', 'Animate Loading', 'boolean', props.animateLoading)}
              </div>
            ))}
            
            {renderSection('Validation', 'validation', (
              <div>
                {renderPropertyEditor('disabledWhenInvalid', 'Disabled When Invalid', 'boolean', props.disabledWhenInvalid)}
                {renderPropertyEditor('resetFormOnClick', 'Reset Form On Click', 'boolean', props.resetFormOnClick)}
              </div>
            ))}
          </div>
        );

      case 'input':
        return (
          <div className="space-y-4">
            {renderSection('Basic', 'basic', (
              <div>
                {renderPropertyEditor('label', 'Label', 'text', props.label)}
                {renderPropertyEditor('placeholder', 'Placeholder', 'text', props.placeholder)}
                {renderPropertyEditor('defaultText', 'Default Text', 'text', props.defaultText)}
                {renderPropertyEditor('inputType', 'Data Type', 'select', props.inputType, ['TEXT', 'NUMBER', 'PASSWORD', 'EMAIL', 'SEARCH', 'PHONE', 'CURRENCY'])}
              </div>
            ))}
            
            {renderSection('General', 'general', (
              <div>
                {renderPropertyEditor('visible', 'Visible', 'boolean', props.visible)}
                {renderPropertyEditor('disabled', 'Disabled', 'boolean', props.disabled)}
                {renderPropertyEditor('readOnly', 'Read Only', 'boolean', props.readOnly)}
                {renderPropertyEditor('required', 'Required', 'boolean', props.required)}
                {renderPropertyEditor('spellCheck', 'Spell Check', 'boolean', props.spellCheck)}
                {renderPropertyEditor('autoFocus', 'Auto Focus', 'boolean', props.autoFocus)}
              </div>
            ))}
            
            {renderSection('Validation', 'validation', (
              <div>
                {renderPropertyEditor('maxChars', 'Max Characters', 'number', props.maxChars)}
                {renderPropertyEditor('regex', 'Regex', 'text', props.regex)}
                {renderPropertyEditor('errorMessage', 'Error Message', 'text', props.errorMessage)}
                {renderPropertyEditor('validationMessage', 'Valid Message', 'text', props.validationMessage)}
              </div>
            ))}
          </div>
        );

      case 'text':
        return (
          <div className="space-y-4">
            {renderSection('Basic', 'basic', (
              <div>
                {renderPropertyEditor('text', 'Text', 'textarea', props.text)}
                {renderPropertyEditor('textStyle', 'Text Style', 'select', props.textStyle, ['HEADING1', 'HEADING2', 'HEADING3', 'BODY1', 'BODY2', 'CAPTION', 'SUBTITLE1', 'SUBTITLE2'])}
                {renderPropertyEditor('textAlign', 'Text Align', 'select', props.textAlign, ['LEFT', 'CENTER', 'RIGHT', 'JUSTIFY'])}
              </div>
            ))}
            
            {renderSection('General', 'general', (
              <div>
                {renderPropertyEditor('visible', 'Visible', 'boolean', props.visible)}
                {renderPropertyEditor('animateLoading', 'Animate Loading', 'boolean', props.animateLoading)}
                {renderPropertyEditor('overflow', 'Overflow', 'select', props.overflow, ['NONE', 'SCROLL', 'TRUNCATE'])}
                {renderPropertyEditor('shouldTruncate', 'Should Truncate', 'boolean', props.shouldTruncate)}
              </div>
            ))}
          </div>
        );

      case 'table':
        return (
          <div className="space-y-4">
            {renderSection('Data', 'data', (
              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-white mb-2">
                    Table Data
                    <span className="ml-1 px-1 py-0.5 bg-blue-600 text-xs rounded">JS</span>
                  </label>
                  <textarea
                    value={typeof props.tableData === 'string' ? props.tableData : ''}
                    onChange={(e) => handlePropertyChange('tableData', e.target.value)}
                    placeholder="{{getUsersAPI.data}} or {{getUsersAPI.data.data}}"
                    rows={3}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm font-mono focus:outline-none focus:border-blue-500 resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1">
                    Bind to API response using {'{{'} {'}}'} syntax
                  </p>
                </div>
              </div>
            ))}

            {renderSection('Basic', 'basic', (
              <div>
                {renderPropertyEditor('defaultSearchText', 'Default Search Text', 'text', props.defaultSearchText)}
                {renderPropertyEditor('defaultPageSize', 'Default Page Size', 'number', props.defaultPageSize)}
              </div>
            ))}

            {renderSection('General', 'general', (
              <div>
                {renderPropertyEditor('visible', 'Visible', 'boolean', props.visible)}
                {renderPropertyEditor('showPagination', 'Show Pagination', 'boolean', props.showPagination)}
                {renderPropertyEditor('enableClientSideSearch', 'Enable Client Side Search', 'boolean', props.enableClientSideSearch)}
                {renderPropertyEditor('multiRowSelection', 'Multi Row Selection', 'boolean', props.multiRowSelection)}
                {renderPropertyEditor('animateLoading', 'Animate Loading', 'boolean', props.animateLoading)}
              </div>
            ))}
          </div>
        );

      default:
        return (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">Properties for {type} component coming soon</p>
          </div>
        );
    }
  };

  const renderStyleEditor = () => (
    <div className="space-y-4">
      {renderSection('Position', 'position', (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-white mb-2">Width</label>
            <input
              type="number"
              value={selectedComponent.width}
              onChange={(e) => updateComponent(selectedComponent.id, { width: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Height</label>
            <input
              type="number"
              value={selectedComponent.height}
              onChange={(e) => updateComponent(selectedComponent.id, { height: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">X Position</label>
            <input
              type="number"
              value={selectedComponent.x}
              onChange={(e) => updateComponent(selectedComponent.id, { x: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Y Position</label>
            <input
              type="number"
              value={selectedComponent.y}
              onChange={(e) => updateComponent(selectedComponent.id, { y: Number(e.target.value) })}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      ))}

      {renderSection('Colors', 'colors', (
        <div>
          {renderColorPicker('Background Color', selectedComponent.style?.backgroundColor, (value) => handleStyleChange('backgroundColor', value))}
          {renderColorPicker('Border Color', selectedComponent.style?.borderColor, (value) => handleStyleChange('borderColor', value))}
          {renderColorPicker('Text Color', selectedComponent.style?.color, (value) => handleStyleChange('color', value))}
        </div>
      ))}

      {renderSection('Border & Shadow', 'border', (
        <div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Border Width</label>
            <input
              type="number"
              value={selectedComponent.style?.borderWidth || 0}
              onChange={(e) => handleStyleChange('borderWidth', `${e.target.value}px`)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Border Radius</label>
            <input
              type="number"
              value={selectedComponent.style?.borderRadius || 0}
              onChange={(e) => handleStyleChange('borderRadius', `${e.target.value}px`)}
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-white mb-2">Box Shadow</label>
            <input
              type="text"
              value={selectedComponent.style?.boxShadow || ''}
              onChange={(e) => handleStyleChange('boxShadow', e.target.value)}
              placeholder="0 2px 4px rgba(0,0,0,0.1)"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>
      ))}
    </div>
  );

  const renderActionsEditor = () => {
    const { type } = selectedComponent;
    
    return (
      <div className="space-y-4">
        {type === 'button' && renderActionEditor('onClick', 'onClick')}
        {type === 'input' && (
          <>
            {renderActionEditor('onTextChanged', 'onTextChanged')}
            {renderActionEditor('onFocusLost', 'onFocusLost')}
            {renderActionEditor('onSubmit', 'onSubmit')}
          </>
        )}
        {type === 'table' && (
          <>
            {renderActionEditor('onRowSelected', 'onRowSelected')}
            {renderActionEditor('onPageChange', 'onPageChange')}
            {renderActionEditor('onSearchTextChanged', 'onSearchTextChanged')}
          </>
        )}
      </div>
    );
  };

  return (
    <div className="h-full flex flex-col bg-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">{selectedComponent.type}</h3>
          <div className="flex items-center gap-2">
            <button className="p-1 text-gray-400 hover:text-white">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search for controls, labels etc"
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-700">
        {[
          { id: 'content', label: 'Content', icon: Settings },
          { id: 'style', label: 'Style', icon: Palette },
          { id: 'actions', label: 'Actions', icon: Code }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-300 hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'content' && renderComponentProperties()}
        {activeTab === 'style' && renderStyleEditor()}
        {activeTab === 'actions' && renderActionsEditor()}
      </div>
    </div>
  );
};