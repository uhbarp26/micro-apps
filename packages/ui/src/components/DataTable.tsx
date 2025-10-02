import React, { useState, useMemo, useEffect } from 'react';
import { clsx } from 'clsx';
import { Search, Filter, Download, ChevronUp, ChevronDown, MoreVertical, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';

// Badge style configuration for advanced badge rendering
export interface BadgeConfig {
  backgroundColor?: string;
  color?: string;
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'neutral';
  icon?: string;
}

export interface Column<T = any> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'number' | 'date';
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T, index: number) => React.ReactNode;
  exportRender?: (value: any, row: T) => string;
  headerStyle?: React.CSSProperties;
  cellStyle?: React.CSSProperties;
  // For badge columns with custom styling
  badgeConfig?: {
    [value: string]: BadgeConfig;
  };
}

// Export configuration
export interface ExportConfig<T = any> {
  filename: string;
  formats?: ('csv' | 'excel' | 'pdf')[];
  customData?: (data: T[]) => any[];
  includeFilters?: boolean;
  includeTimestamp?: boolean;
}

// Row action interface
export interface RowAction<T = any> {
  label: string;
  icon?: React.ReactNode;
  onClick: (row: T, index: number) => void;
  disabled?: (row: T) => boolean;
  href?: (row: T) => string;
  target?: string;
  variant?: 'default' | 'destructive';
}

export interface DataTableProps<T = any> {
  data: T[];
  columns: Column<T>[];
  title?: string;
  subtitle?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  filterable?: boolean;
  exportable?: boolean;
  exportConfig?: ExportConfig<T>;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
  compact?: boolean;
  striped?: boolean;
  bordered?: boolean;
  hoverable?: boolean;
  paginated?: boolean;
  pageSize?: number;
  onRowClick?: (row: T, index: number) => void;
  rowActions?: RowAction<T>[];
}

type SortDirection = 'asc' | 'desc' | null;

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  title,
  subtitle,
  searchable = true,
  searchPlaceholder = 'Search...',
  filterable = true,
  exportable = true,
  exportConfig,
  loading = false,
  emptyMessage = 'No data available',
  className,
  compact = false,
  striped = true,
  bordered = true,
  hoverable = true,
  paginated = true,
  pageSize = 10,
  onRowClick,
  rowActions = [],
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortColumn, setSortColumn] = useState<keyof T | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);
  const [showColumnFilters, setShowColumnFilters] = useState<Record<string, boolean>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [currentPageSize, setCurrentPageSize] = useState(pageSize);

  // Filter and sort data
  const processedData = useMemo(() => {
    let filtered = data;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(item =>
        columns.some(column => {
          const value = item[column.key];
          return String(value).toLowerCase().includes(searchQuery.toLowerCase());
        })
      );
    }

    // Apply column filters
    Object.entries(columnFilters).forEach(([key, filterValue]) => {
      if (filterValue) {
        filtered = filtered.filter(item =>
          String(item[key]).toLowerCase().includes(filterValue.toLowerCase())
        );
      }
    });

    // Apply sorting
    if (sortColumn && sortDirection) {
      filtered.sort((a, b) => {
        const aValue = a[sortColumn];
        const bValue = b[sortColumn];
        
        if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, searchQuery, columnFilters, sortColumn, sortDirection, columns]);

  // Calculate pagination
  const totalPages = paginated ? Math.ceil(processedData.length / currentPageSize) : 1;
  const startIndex = paginated ? (currentPage - 1) * currentPageSize : 0;
  const endIndex = paginated ? startIndex + currentPageSize : processedData.length;
  const paginatedData = paginated ? processedData.slice(startIndex, endIndex) : processedData;

  // Reset to first page when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [processedData.length]);

  // Get unique values for select filters
  const getUniqueColumnValues = (columnKey: keyof T) => {
    return [...new Set(data.map(item => String(item[columnKey])))].sort();
  };

  const handleSort = (column: Column<T>) => {
    if (!column.sortable) return;

    if (sortColumn === column.key) {
      setSortDirection(current => {
        if (current === 'asc') return 'desc';
        if (current === 'desc') return null;
        return 'asc';
      });
      if (sortDirection === 'desc') {
        setSortColumn(null);
      }
    } else {
      setSortColumn(column.key);
      setSortDirection('asc');
    }
  };

  const handleColumnFilter = (columnKey: string, value: string) => {
    setColumnFilters(prev => ({
      ...prev,
      [columnKey]: value,
    }));
  };

  const toggleColumnFilter = (column: string) => {
    setShowColumnFilters(prev => ({
      ...prev,
      [column]: !prev[column]
    }));
  };

  const clearColumnFilter = (column: string) => {
    setColumnFilters(prev => {
      const newFilters = { ...prev };
      delete newFilters[column];
      return newFilters;
    });
    setShowColumnFilters(prev => ({
      ...prev,
      [column]: false
    }));
  };

  const clearFilters = () => {
    setColumnFilters({});
    setSearchQuery('');
    setShowColumnFilters({});
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setCurrentPageSize(newPageSize);
    setCurrentPage(1);
  };

  const exportToCSV = () => {
    const config = exportConfig || { filename: title?.toLowerCase().replace(/\s+/g, '-') || 'data' };
    const headers = columns.map(col => col.label).join(',');
    const rows = processedData.map(row =>
      columns.map(col => {
        const value = row[col.key];
        if (col.exportRender) {
          return col.exportRender(value, row);
        }
        return typeof value === 'string' && value.includes(',') 
          ? `"${value}"` 
          : String(value);
      }).join(',')
    );
    
    const csv = [headers, ...rows].join('\
');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${config.filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getSortIcon = (column: Column<T>) => {
    if (!column.sortable) return null;
    if (sortColumn !== column.key) return null;
    return sortDirection === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  // Render cell content with badge support
  const renderCell = (column: Column<T>, item: T, index: number) => {
    const value = item[column.key];
    
    if (column.render) {
      return column.render(value, item, index);
    }
    
    // Handle badge configuration
    if (column.badgeConfig && value) {
      const badgeStyle = column.badgeConfig[String(value)];
      if (badgeStyle) {
        return (
          <Badge
            variant={badgeStyle.variant || 'neutral'}
            size="sm"
            style={{
              backgroundColor: badgeStyle.backgroundColor,
              color: badgeStyle.color,
            }}
          >
            {badgeStyle.icon} {String(value)}
          </Badge>
        );
      }
    }
    
    return <span>{String(value || '')}</span>;
  };

  // Render column filter
  const renderColumnFilter = (column: Column<T>) => {
    const filterType = column.filterType || 'text';
    const value = columnFilters[String(column.key)] || '';

    switch (filterType) {
      case 'select':
        return (
          <div className="flex gap-1">
            <select
              value={value}
              onChange={(e) => handleColumnFilter(String(column.key), e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">All</option>
              {getUniqueColumnValues(column.key).map(uniqueValue => (
                <option key={uniqueValue} value={uniqueValue}>
                  {uniqueValue}
                </option>
              ))}
            </select>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clearColumnFilter(String(column.key))}
              className="px-1 py-1 h-auto min-h-0"
            >
              ×
            </Button>
          </div>
        );
      
      case 'number':
        return (
          <div className="flex gap-1">
            <input
              type="number"
              placeholder="Filter..."
              value={value}
              onChange={(e) => handleColumnFilter(String(column.key), e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clearColumnFilter(String(column.key))}
              className="px-1 py-1 h-auto min-h-0"
            >
              ×
            </Button>
          </div>
        );
      
      case 'date':
        return (
          <div className="flex gap-1">
            <input
              type="date"
              value={value}
              onChange={(e) => handleColumnFilter(String(column.key), e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clearColumnFilter(String(column.key))}
              className="px-1 py-1 h-auto min-h-0"
            >
              ×
            </Button>
          </div>
        );
      
      case 'text':
      default:
        return (
          <div className="flex gap-1">
            <input
              type="text"
              placeholder="Filter..."
              value={value}
              onChange={(e) => handleColumnFilter(String(column.key), e.target.value)}
              className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => clearColumnFilter(String(column.key))}
              className="px-1 py-1 h-auto min-h-0"
            >
              ×
            </Button>
          </div>
        );
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className={clsx('bg-white rounded-lg shadow', className)}>
      {/* Header */}
      {(title || subtitle || searchable || filterable || exportable) && (
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              {title && <h3 className="text-lg font-medium text-gray-900">{title}</h3>}
              {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{processedData.length} records</span>
              
              {searchable && (
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder={searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    style={{ width: '250px' }}
                  />
                </div>
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                leftIcon={<Filter className="w-4 h-4" />}
              >
                Clear
              </Button>
              
              {exportable && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={exportToCSV}
                  leftIcon={<Download className="w-4 h-4" />}
                >
                  Export
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full" style={{ minWidth: '1200px' }}>
          <thead className={clsx('bg-gray-50', { 'text-sm': compact })}>
            <tr>
              {columns.map((column) => (
                <th
                  key={String(column.key)}
                  style={{ width: column.width, ...column.headerStyle }}
                  className={clsx(
                    'px-4 py-3 text-left font-medium text-gray-900',
                    {
                      'cursor-pointer hover:bg-gray-100': column.sortable,
                      'py-2': compact,
                    }
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div 
                      className="flex items-center gap-2"
                      onClick={() => handleSort(column)}
                    >
                      {column.label}
                      {getSortIcon(column)}
                    </div>
                    {filterable && column.filterable !== false && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleColumnFilter(String(column.key))}
                        className={clsx(
                          'px-1 py-1 h-auto min-h-0',
                          { 'bg-primary-100': showColumnFilters[String(column.key)] }
                        )}
                      >
                        <Filter className="w-3 h-3" />
                      </Button>
                    )}
                  </div>
                  {filterable && column.filterable !== false && showColumnFilters[String(column.key)] && (
                    <div className="mt-1">
                      {renderColumnFilter(column)}
                    </div>
                  )}
                </th>
              ))}
              {rowActions.length > 0 && (
                <th className="px-4 py-3 text-center font-medium text-gray-900 w-24">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className={clsx({ 'divide-y divide-gray-200': bordered })}>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (rowActions.length > 0 ? 1 : 0)} className="px-4 py-8 text-center text-gray-500">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, index) => (
                <tr
                  key={index}
                  className={clsx(
                    {
                      'bg-gray-50': striped && index % 2 === 1,
                      'hover:bg-gray-50': hoverable,
                      'cursor-pointer': onRowClick,
                    }
                  )}
                  onClick={() => onRowClick?.(row, index)}
                >
                  {columns.map((column) => (
                    <td
                      key={String(column.key)}
                      style={{ 
                        textAlign: column.align || 'left',
                        ...column.cellStyle 
                      }}
                      className={clsx(
                        'px-4 py-3 text-sm text-gray-900',
                        { 'py-2': compact }
                      )}
                    >
                      {renderCell(column, row, index)}
                    </td>
                  ))}
                  {rowActions.length > 0 && (
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {rowActions.map((action, actionIndex) => {
                          if (action.href) {
                            return (
                              <a
                                key={actionIndex}
                                href={typeof action.href === 'function' ? action.href(row) : action.href}
                                target={action.target}
                                className="inline-flex items-center justify-center w-8 h-8 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded transition-colors"
                                title={action.label}
                              >
                                {action.icon}
                              </a>
                            );
                          }
                          
                          return (
                            <Button
                              key={actionIndex}
                              variant={action.variant === 'destructive' ? 'destructive' : 'ghost'}
                              size="sm"
                              iconOnly
                              disabled={action.disabled ? action.disabled(row) : false}
                              onClick={(e) => {
                                e.stopPropagation();
                                action.onClick(row, index);
                              }}
                              title={action.label}
                              className="w-8 h-8 p-0"
                            >
                              {action.icon || <MoreVertical className="w-4 h-4" />}
                            </Button>
                          );
                        })}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Footer with Pagination */}
      {paginated && (
        <div className="px-4 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            {/* Left: Page Size Selector */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Showing</span>
              <select
                value={currentPageSize}
                onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                className="px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={75}>75</option>
                <option value={100}>100</option>
              </select>
              <span className="text-sm text-gray-500">entries per page</span>
            </div>
            
            {/* Right: Record Count and Navigation */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">
                Showing {startIndex + 1} to {Math.min(endIndex, processedData.length)} of {processedData.length} entries
              </span>
              
              {/* Navigation Buttons */}
              {totalPages > 1 && (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    onClick={() => setCurrentPage(1)}
                    disabled={currentPage === 1}
                    title="First page"
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                    disabled={currentPage === 1}
                    title="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  
                  <span className="text-sm text-gray-500 px-2">
                    Page {currentPage} of {totalPages}
                  </span>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                    disabled={currentPage === totalPages}
                    title="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconOnly
                    onClick={() => setCurrentPage(totalPages)}
                    disabled={currentPage === totalPages}
                    title="Last page"
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataTable;