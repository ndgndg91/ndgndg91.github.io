import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { renderHook, act } from '@testing-library/react';
import { useIpAddress } from '../hooks/useIpAddress';
import useTimestamp from '../hooks/useTimestamp';
import { useXmlParser } from '../components/tools/string/useXmlParser';
import { useJsonParser } from '../components/tools/string/useJsonParser';
import Timestamp from '../components/tools/time/Timestamp';
import StringDiffChecker from '../components/tools/string/StringDiffChecker';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import MainContent from '../components/MainContent';
import * as bookmarkUtils from '../utils/bookmark';

describe('Runtime bug fixes', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('useIpAddress fetches IP and location after mount and handles -gu to Seoul mapping safely', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ip: '1.2.3.4' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          city: 'Gangnam-gu',
          region: 'Seoul',
          country_name: 'South Korea',
          latitude: 37.5,
          longitude: 127.0,
          org: 'KT',
          ipv6: null,
        }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useIpAddress());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(result.current.error).toBeNull();
    expect(result.current.ipData.ip).toBe('1.2.3.4');
    expect(result.current.ipData.location?.city).toBe('Seoul');
    expect(result.current.ipData.location?.ipv6).toBe('Not detected');
  });

  it('useIpAddress sets error state instead of throwing when location payload has error or missing city', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ ip: '1.2.3.4' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ error: true, reason: 'RateLimited' }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const { result } = renderHook(() => useIpAddress());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('RateLimited');
  });

  it('useTimestamp starts updating immediately on mount without changing timezone', async () => {
    const { result } = renderHook(() => useTimestamp());

    await waitFor(() => {
      expect(result.current.currentTimestamp).toBeGreaterThan(0);
    });
    expect(result.current.currentDatetime).not.toBe('');
  });

  it('Timestamp Now button populates input and immediately converts without error', () => {
    render(
      <MemoryRouter>
        <Timestamp />
      </MemoryRouter>
    );

    const [nowButton] = screen.getAllByRole('button', { name: 'Now' });
    fireEvent.click(nowButton);

    expect(screen.queryByText('Please enter a valid Unix Timestamp')).not.toBeInTheDocument();
    const input = screen.getByLabelText('Enter Unix Timestamp:') as HTMLInputElement;
    expect(Number(input.value)).toBeGreaterThan(1700000000);
  });

  it('StringDiffChecker renders both removed and added words when texts differ', () => {
    render(
      <MemoryRouter>
        <StringDiffChecker />
      </MemoryRouter>
    );

    const firstTextarea = screen.getByLabelText('First Text');
    const secondTextarea = screen.getByLabelText('Second Text');

    fireEvent.change(firstTextarea, { target: { value: 'hello old world' } });
    fireEvent.change(secondTextarea, { target: { value: 'hello new world' } });
    fireEvent.click(screen.getByRole('button', { name: 'Compare Texts' }));

    expect(screen.getByText('old')).toBeInTheDocument();
    expect(screen.getByText('new')).toBeInTheDocument();
  });

  it('useXmlParser applies indentLevel and rejects malformed XML', () => {
    const { result } = renderHook(() => useXmlParser());

    act(() => {
      result.current.setInput('<root><child>text</child></root>');
    });
    act(() => {
      result.current.parseXml();
    });
    expect(result.current.error).toBe('');
    expect(result.current.output).toContain('\n  <child>');

    act(() => {
      result.current.setIndentLevel(4);
    });
    expect(result.current.output).toContain('\n    <child>');

    act(() => {
      result.current.setInput('<root><unclosed></root>');
    });
    act(() => {
      result.current.parseXml();
    });
    expect(result.current.error).toMatch(/Error parsing XML/i);
  });

  it('useJsonParser re-formats existing parsed output when indentLevel changes', () => {
    const { result } = renderHook(() => useJsonParser());

    act(() => {
      result.current.setInput('{"a":1}');
    });
    act(() => {
      result.current.parseJson();
    });
    expect(result.current.output).toBe('{\n  "a": 1\n}');

    act(() => {
      result.current.setIndentLevel(4);
    });
    expect(result.current.output).toBe('{\n    "a": 1\n}');
  });

  it('Header Add Bookmark triggers bookmark helper and internal nav uses client-side Link without CarDashboard', () => {
    const bookmarkSpy = vi.spyOn(bookmarkUtils, 'triggerAddBookmark').mockImplementation(() => {});
    render(
      <MemoryRouter>
        <Header
          darkMode={false}
          onToggleDarkMode={() => {}}
          onToggleMobileMenu={() => {}}
          onToggleRightMobileMenu={() => {}}
        />
        <Sidebar />
        <MainContent />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Add Bookmark/i }));
    expect(bookmarkSpy).toHaveBeenCalledTimes(1);

    expect(screen.queryByText(/Car Dashboard/i)).not.toBeInTheDocument();
    const blogLink = screen.getByRole('link', { name: /Software Engineer/i });
    expect(blogLink.getAttribute('href')).toBe('/blog/software-engineer/list/');
  });
});
