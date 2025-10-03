import React, { useState } from 'react';
import { useDrag } from 'react-dnd';
import { useAppStore } from '../store/useAppStore';
import { ComponentType, ComponentDefinition } from '../types';
import {
  Type,
  Square,
  Image,
  Table,
  ChevronDown,
  Search,
  MousePointer,
  Layers,
  Grid3x3,
  FileText,
  Calendar,
  Upload,
  Phone,
  DollarSign,
  CheckSquare,
  Code,
  Star,
  Menu,
  Divide,
  BarChart3,
  Play,
  Volume2,
  Video,
  Map,
  Monitor
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<any>> = {
  Type,
  Square,
  Image,
  Table,
  ChevronDown,
  Search,
  MousePointer,
  Layers,
  Grid3x3,
  FileText,
  Calendar,
  Upload,
  Phone,
  DollarSign,
  CheckSquare,
  Code,
  Star,
  Menu,
  Divide,
  BarChart3,
  Play,
  Volume2,
  Video,
  Map,
  Monitor
};

interface DraggableComponentItemProps {
  definition: ComponentDefinition;
}

const DraggableComponentItem: React.FC<DraggableComponentItemProps> = ({ definition }) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { componentType: definition.type, definition },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const IconComponent = iconMap[definition.icon] || Square;

  return (
    <div
      ref={drag}
      className={`flex items-center gap-3 p-3 rounded-lg cursor-move transition-all duration-200 hover:bg-gray-700 ${
        isDragging ? 'opacity-50 bg-gray-700' : 'bg-gray-750'
      }`}
    >
      <div className="w-8 h-8 flex items-center justify-center bg-gray-600 rounded">
        <IconComponent className="w-4 h-4 text-gray-300" />
      </div>
      <span className="text-sm font-medium text-gray-300">{definition.name}</span>
    </div>
  );
};

export const ComponentLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { addDemoApi } = useAppStore();
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(['suggested', 'inputs', 'buttons', 'display'])
  );

  const categories = [
    { id: 'suggested', name: 'Suggested', icon: Star },
    { id: 'inputs', name: 'Inputs', icon: Square },
    { id: 'buttons', name: 'Buttons', icon: MousePointer },
    { id: 'display', name: 'Display', icon: Monitor }
  ];

  // Add demo API on component mount
  React.useEffect(() => {
    addDemoApi();
  }, [addDemoApi]);

  const componentDefinitions: ComponentDefinition[] = [
    // Suggested Components
    {
      type: 'table',
      name: 'Table',
      icon: 'Table',
      category: 'suggested',
      defaultProps: {
        tableData: [],
        columns: [],
        defaultSearchText: '',
        defaultPageSize: 10,
        showPagination: true,
        enableClientSideSearch: true,
        multiRowSelection: false,
        visible: true,
        animateLoading: false,
        variant: 'DEFAULT'
      },
      defaultStyle: {
        backgroundColor: '#ffffff',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        borderRadius: 8
      },
      defaultSize: { width: 400, height: 300 },
      propertySchema: []
    },
    {
      type: 'input',
      name: 'Input',
      icon: 'Square',
      category: 'suggested',
      defaultProps: {
        label: 'User Search',
        placeholder: 'Enter text',
        defaultText: '',
        inputType: 'TEXT',
        visible: true,
        disabled: false,
        required: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderWidth: 1,
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },
    {
      type: 'text',
      name: 'Text',
      icon: 'Type',
      category: 'suggested',
      defaultProps: {
        text: 'Sample Text',
        textStyle: 'BODY1',
        textAlign: 'LEFT',
        visible: true
      },
      defaultStyle: {
        color: '#374151',
        fontSize: 14
      },
      defaultSize: { width: 200, height: 40 },
      propertySchema: []
    },
    {
      type: 'select',
      name: 'Select',
      icon: 'ChevronDown',
      category: 'suggested',
      defaultProps: {
        label: 'Select Label',
        placeholder: 'Choose an option',
        options: [
          { label: 'Option 1', value: 'option1' },
          { label: 'Option 2', value: 'option2' },
          { label: 'Option 3', value: 'option3' }
        ],
        visible: true,
        disabled: false,
        isMultiSelect: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderWidth: 1,
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },

    // Input Components
    {
      type: 'currency',
      name: 'Currency Input',
      icon: 'DollarSign',
      category: 'inputs',
      defaultProps: {
        label: 'Currency',
        placeholder: '0.00',
        defaultValue: 0,
        currencyCode: 'USD',
        visible: true,
        disabled: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },
    {
      type: 'datepicker',
      name: 'DatePicker',
      icon: 'Calendar',
      category: 'inputs',
      defaultProps: {
        label: 'Date',
        placeholder: 'Select date',
        visible: true,
        disabled: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },
    {
      type: 'filepicker',
      name: 'FilePicker',
      icon: 'Upload',
      category: 'inputs',
      defaultProps: {
        label: 'Upload File',
        maxFileSize: 10,
        allowedFileTypes: ['image/*'],
        visible: true,
        disabled: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },
    {
      type: 'phone',
      name: 'Phone Input',
      icon: 'Phone',
      category: 'inputs',
      defaultProps: {
        label: 'Phone Number',
        placeholder: '+1 (555) 000-0000',
        defaultCountryCode: 'US',
        visible: true,
        disabled: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderRadius: 6
      },
      defaultSize: { width: 280, height: 80 },
      propertySchema: []
    },
    {
      type: 'richtext',
      name: 'Rich Text Editor',
      icon: 'FileText',
      category: 'inputs',
      defaultProps: {
        defaultValue: '<p>Rich text content</p>',
        placeholder: 'Enter rich text',
        visible: true,
        disabled: false
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderRadius: 6
      },
      defaultSize: { width: 400, height: 200 },
      propertySchema: []
    },

    // Button Components
    {
      type: 'button',
      name: 'Button',
      icon: 'MousePointer',
      category: 'buttons',
      defaultProps: {
        text: 'Button',
        variant: 'PRIMARY',
        size: 'MEDIUM',
        visible: true,
        disabled: false,
        loading: false
      },
      defaultStyle: {
        backgroundColor: '#3b82f6',
        color: '#ffffff',
        borderRadius: 6
      },
      defaultSize: { width: 120, height: 40 },
      propertySchema: []
    },
    {
      type: 'iconbutton',
      name: 'Icon Button',
      icon: 'Star',
      category: 'buttons',
      defaultProps: {
        iconName: '⭐',
        variant: 'PRIMARY',
        size: 'MEDIUM',
        visible: true,
        disabled: false
      },
      defaultStyle: {
        backgroundColor: '#3b82f6',
        color: '#ffffff',
        borderRadius: 6
      },
      defaultSize: { width: 40, height: 40 },
      propertySchema: []
    },

    // Display Components
    {
      type: 'image',
      name: 'Image',
      icon: 'Image',
      category: 'display',
      defaultProps: {
        image: 'https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg?auto=compress&cs=tinysrgb&w=400',
        imageShape: 'RECTANGLE',
        visible: true,
        enableDownload: false,
        enableRotation: false,
        maxZoomLevel: 1
      },
      defaultStyle: {
        borderRadius: 8
      },
      defaultSize: { width: 200, height: 150 },
      propertySchema: []
    },
    {
      type: 'checkbox',
      name: 'Checkbox',
      icon: 'CheckSquare',
      category: 'display',
      defaultProps: {
        label: 'Checkbox Label',
        defaultCheckedState: false,
        visible: true,
        disabled: false,
        required: false
      },
      defaultStyle: {
        accentColor: '#3b82f6'
      },
      defaultSize: { width: 200, height: 40 },
      propertySchema: []
    },
    {
      type: 'customfunction',
      name: 'Custom Function',
      icon: 'Code',
      category: 'display',
      defaultProps: {
        html: '<div>Custom HTML</div>',
        css: '/* Custom CSS */',
        javascript: '// Custom JavaScript',
        visible: true
      },
      defaultStyle: {
        borderColor: '#d1d5db',
        borderWidth: 1,
        borderRadius: 8
      },
      defaultSize: { width: 300, height: 200 },
      propertySchema: []
    }
  ];

  const filteredComponents = componentDefinitions.filter(component =>
    component.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <div className="p-4 h-full overflow-y-auto">
      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-3">Components</h3>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search components..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {categories.map((category) => {
          const categoryComponents = filteredComponents.filter(
            component => component.category === category.id
          );

          if (categoryComponents.length === 0) return null;

          const IconComponent = category.icon;
          const isExpanded = expandedCategories.has(category.id);

          return (
            <div key={category.id} className="space-y-2">
              <button
                onClick={() => toggleCategory(category.id)}
                className="flex items-center justify-between w-full p-2 text-left text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-700 rounded-lg transition-colors"
              >
                <div className="flex items-center gap-2">
                  <IconComponent className="w-4 h-4" />
                  <span>{category.name}</span>
                  <span className="text-xs text-gray-500">({categoryComponents.length})</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="space-y-2 ml-2">
                  {categoryComponents.map((component) => (
                    <DraggableComponentItem
                      key={component.type}
                      definition={component}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filteredComponents.length === 0 && (
        <div className="text-center py-8 text-gray-400">
          <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No components found</p>
        </div>
      )}
    </div>
  );
};