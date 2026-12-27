import { describe, expect, it } from 'bun:test'
import type { EmbedCase, EmbedMainUrlCase } from '../../platforms/cases.js'
import { expectMainUrl, expectRead } from '../../platforms/cases.js'
import { googlesheets } from './googlesheets.js'

const embedCases: Array<EmbedCase> = [
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml',
    'sheet',
    {
      publishedId:
        '2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml?gid=393389165&range=A30:I34',
    'sheet',
    {
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
      gid: '393389165',
      range: 'A30:I34',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
    'sheet',
    {
      account: '2',
      publishedId:
        '2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9',
      gid: '0',
      single: 'true',
    },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
    'sheet',
    {
      workspace: 'example.com',
      publishedId:
        '2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9',
      gid: '0',
      single: 'true',
    },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/1dK6ywx4Zv0G-C8YE8cpnzses0R5MJAWA36SYVl74Pi0/edit',
    'sheet',
    { workspace: 'example.com', id: '1dK6ywx4Zv0G-C8YE8cpnzses0R5MJAWA36SYVl74Pi0' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1je2Bj1k_HJSOKAtFtOrHoUEFCIm1AG5JlS7Z3T1mp3E/pubhtml?gid=0&single=true',
    'sheet',
    { id: '1je2Bj1k_HJSOKAtFtOrHoUEFCIm1AG5JlS7Z3T1mp3E', gid: '0', single: 'true' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml/sheet?gid=573553659',
    'sheet',
    { id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0', gid: '573553659' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1dK6ywx4Zv0G-C8YE8cpnzses0R5MJAWA36SYVl74Pi0/preview',
    'sheet',
    { id: '1dK6ywx4Zv0G-C8YE8cpnzses0R5MJAWA36SYVl74Pi0' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1lbhLGFvh3K1L4vCLPZ0n1EoZsIvP2223Xa7T3jTz874/preview#gid=1192960626',
    'sheet',
    { id: '1lbhLGFvh3K1L4vCLPZ0n1EoZsIvP2223Xa7T3jTz874', tab: '1192960626' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1WBvHidMuiVLPuMKQ0HgSYqg_zxtj3sl3cwT7P89HATQ/edit?gid=0#gid=0',
    'sheet',
    { id: '1WBvHidMuiVLPuMKQ0HgSYqg_zxtj3sl3cwT7P89HATQ', gid: '0', tab: '0' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1KDKx8_xOZdFzqyShk7iKKOesyzm1yaXNbKq135QKzcI/edit?usp=sharing',
    'sheet',
    { id: '1KDKx8_xOZdFzqyShk7iKKOesyzm1yaXNbKq135QKzcI' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1v_cAZz7QkFTJ0KF_w6If31DBseYylcv3_cjAPa9qi5o',
    'sheet',
    { id: '1v_cAZz7QkFTJ0KF_w6If31DBseYylcv3_cjAPa9qi5o' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTer4F1dwvz5S6cFf_pr768UANwA6btXwwKCOCHteBJn5GOXkiXGj0wjHiVlU6xos8MWd56Y_pLsmAL/pubchart?oid=1703615479&format=image',
    'chart',
    {
      publishedId:
        '2PACX-1vTer4F1dwvz5S6cFf_pr768UANwA6btXwwKCOCHteBJn5GOXkiXGj0wjHiVlU6xos8MWd56Y_pLsmAL',
      oid: '1703615479',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1s8zs0Ho1XvBGXspVh2mEOfiE06g-4J2BFip8rOdLVho/pubchart?oid=390769411',
    'chart',
    { id: '1s8zs0Ho1XvBGXspVh2mEOfiE06g-4J2BFip8rOdLVho', oid: '390769411' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/chartiframe?oid=819666174',
    'chart',
    { id: '1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc', oid: '819666174' },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/chartiframe?oid=819666174',
    'chart',
    {
      workspace: 'example.com',
      id: '1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc',
      oid: '819666174',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub?output=html',
    'sheet',
    {
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
      output: 'html',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub?output=html',
    'sheet',
    {
      account: '2',
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
      output: 'html',
    },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub?output=html',
    'sheet',
    {
      workspace: 'example.com',
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
      output: 'html',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?output=html',
    'sheet',
    { id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0', output: 'html' },
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?output=html',
    'sheet',
    { account: '2', id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0', output: 'html' },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?output=html',
    'sheet',
    {
      workspace: 'example.com',
      id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0',
      output: 'html',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub',
    'sheet',
    {
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub',
    'sheet',
    {
      account: '2',
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
    },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub',
    'sheet',
    {
      workspace: 'example.com',
      publishedId:
        '2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr',
    },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub',
    'sheet',
    { id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0' },
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub',
    'sheet',
    { account: '2', id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0' },
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub',
    'sheet',
    { workspace: 'example.com', id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0' },
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?gid=573553659&single=true&output=html',
    'sheet',
    {
      id: '1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0',
      gid: '573553659',
      single: 'true',
      output: 'html',
    },
  ],
]

const refusedEmbedValues: Array<string> = [
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/edit',
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/preview',
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x',
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml/',
  'https://docs.google.com/SPREADSHEETS/D/E/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/PUBHTML',
  'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/GVIZ/CHARTIFRAME?oid=819666174',
  'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/tq?oid=819666174',
  'https://docs.google.com/spreadsheets/d/1ZXkA7dZDAvp78rfhz_HPurHEOrB_fM86sNvrQ5YDHFg/htmlembed',
  'https://docs.google.com/spreadsheets/d/1ZXkA7dZDAvp78rfhz_HPurHEOrB_fM86sNvrQ5YDHFg/export?format=xlsx',
  'https://docs.google.com/spreadsheets/x/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml',
  'https://docs.google.com/spreadsheets/d/',
  'https://docs.google.com/spreadsheet/pub?key=0AuGPdilGXWBhdEZPbjRUQ0ZJSnhLLV91aHBWWVlXZ3c&output=html&widget=true',
  'https://docs.google.com/spreadsheets/u/x/d/1dK6ywx4Zv0G-C8YE8cpnzses0R5MJAWA36SYVl74Pi0/preview',
  'https://docs.google.com/presentation/d/e/2PACX-1vTrfBoW3wH95ukhsgLZ6cmoSYewTL4-eamSe5ajsiM6UJqYH50L6rdR_udIG40Gfw/pubhtml',
  'https://evil.test/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml',
  'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?output=csv',
  'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?gid=1&amp;single=true&amp;output=csv',
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub?gid=0&single=true&output=csv',
]

const embedMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml?widget=true&headers=false',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vRGFJDoBb2POn_awnKgtowDGlMDAdue4UQCM9HlSxOwl0GtF8j0pv3UAkRW6GiLDf5G13atG4Pysk4x/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1gK8t8PedCgoRnLjulWMkJHIU7lecnmmhNcyVgVoZHYQ/pubhtml?gid=0&single=true&output=html',
    'https://docs.google.com/spreadsheets/d/1gK8t8PedCgoRnLjulWMkJHIU7lecnmmhNcyVgVoZHYQ/pubhtml?gid=0&single=true',
  ],
  [
    'https://docs.google.com/spreadsheets/d/16a7PMTGa9WtCz7InV8beA229cJv1XMROpMbIrygJJ-M/pubhtml?gid=1618494729&single=true&widget=true&headers=false&&range=a1:j',
    'https://docs.google.com/spreadsheets/d/16a7PMTGa9WtCz7InV8beA229cJv1XMROpMbIrygJJ-M/pubhtml?gid=1618494729&single=true&range=a1:j',
  ],
  [
    'https://docs.google.com/spreadsheets/u/2/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vSycY-A50zVwI1MTL21nGd-CbjRD3hg6jOeujz18Rcy26K07py-fwJsmSkTbn89Lc1yfdREFGEHX7V9/pubhtml?gid=0&single=true',
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vQZs0nSuXimq1nrFUgP_84KEuRfrbB3fGRXvsIWxswuG_ZQ7c-GaMB8vBKxWUqcXh85NCkXv76_6AYP/pubhtml?widget=true&headers=false#gid=',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vQZs0nSuXimq1nrFUgP_84KEuRfrbB3fGRXvsIWxswuG_ZQ7c-GaMB8vBKxWUqcXh85NCkXv76_6AYP/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1KDKx8_xOZdFzqyShk7iKKOesyzm1yaXNbKq135QKzcI/edit?usp=sharing',
    'https://docs.google.com/spreadsheets/d/1KDKx8_xOZdFzqyShk7iKKOesyzm1yaXNbKq135QKzcI/preview',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1OLBYgRrauNsWyEkVGvPscXOcnHzWekxJznkCBHs4HPo/edit?rm=minimal&gid=2109176598#gid=2109176598',
    'https://docs.google.com/spreadsheets/d/1OLBYgRrauNsWyEkVGvPscXOcnHzWekxJznkCBHs4HPo/preview?gid=2109176598#gid=2109176598',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1zm2Fdsl6Y8lQQsiLnFTaGiL24qdBeOqV_WnZ_uuyeCM/preview#gid=',
    'https://docs.google.com/spreadsheets/d/1zm2Fdsl6Y8lQQsiLnFTaGiL24qdBeOqV_WnZ_uuyeCM/preview',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1v_cAZz7QkFTJ0KF_w6If31DBseYylcv3_cjAPa9qi5o',
    'https://docs.google.com/spreadsheets/d/1v_cAZz7QkFTJ0KF_w6If31DBseYylcv3_cjAPa9qi5o/preview',
  ],
  [
    'https://docs.google.com/spreadsheets/d/12eGQA3Go0aBYEcbpwd8QddARuQiDCbsaO9XWV26UW6o/pubchart?oid=1123833282&format=interactive',
    'https://docs.google.com/spreadsheets/d/12eGQA3Go0aBYEcbpwd8QddARuQiDCbsaO9XWV26UW6o/pubchart?oid=1123833282',
  ],
  [
    'https://docs.google.com/a/example.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/chartiframe?oid=819666174',
    'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/chartiframe?oid=819666174',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?gid=573553659&single=true&output=html',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml?gid=573553659&single=true',
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pub?output=html',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1E_-E_908mv7c4Yt34y7TNIfYhIy3vJzgo5Am0S9p12E?output=html&widget=true',
    'https://docs.google.com/spreadsheets/d/1E_-E_908mv7c4Yt34y7TNIfYhIy3vJzgo5Am0S9p12E/preview',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/edit?output=html#gid=5',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/preview#gid=5',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/preview?output=html&gid=5',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/preview?gid=5',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml?gid=5&single=true&output=pdf',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml?gid=5&single=true',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml/sheet?gid=5&output=html',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml/sheet?gid=5',
  ],
]

const embedPageUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml/sheet?gid=393389165',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml?gid=393389165&range=A30:I34',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml/sheet?gid=573553659',
    'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1D6w8dbh2Fkftr1k6puOjq-Q2xiTKYt1Tutn65X82KMQ/pubhtml?gid=0',
    'https://docs.google.com/spreadsheets/d/1D6w8dbh2Fkftr1k6puOjq-Q2xiTKYt1Tutn65X82KMQ/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1lbhLGFvh3K1L4vCLPZ0n1EoZsIvP2223Xa7T3jTz874/preview#gid=1192960626',
    'https://docs.google.com/spreadsheets/d/1lbhLGFvh3K1L4vCLPZ0n1EoZsIvP2223Xa7T3jTz874/edit',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1D6w8dbh2Fkftr1k6puOjq-Q2xiTKYt1Tutn65X82KMQ/preview',
    'https://docs.google.com/spreadsheets/d/1D6w8dbh2Fkftr1k6puOjq-Q2xiTKYt1Tutn65X82KMQ/edit',
  ],
  [
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubchart?oid=393389165',
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vTkvnj4-XYq1a5yilaz2lZ1huzi7tsxQXnjZUwhC1mqo5XFBwkJPwtjqJakL0uy2n8xptrmMEtJZQXr/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1s8zs0Ho1XvBGXspVh2mEOfiE06g-4J2BFip8rOdLVho/pubchart?oid=390769411',
    'https://docs.google.com/spreadsheets/d/1s8zs0Ho1XvBGXspVh2mEOfiE06g-4J2BFip8rOdLVho/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/gviz/chartiframe?oid=819666174',
    'https://docs.google.com/spreadsheets/d/1CtPkK9IBPC6zoNezA2qO7TALen9wH-a2ZCpCO_VQcPc/pubhtml',
  ],
]

const variantMainUrlCases: Array<EmbedMainUrlCase> = [
  [
    'https://docs.google.com/spreadsheets/d/abc/pubhtml',
    'https://docs.google.com/spreadsheets/d/abc/pubhtml',
  ],
  [
    'https://docs.google.com/spreadsheets/d/abc/edit',
    'https://docs.google.com/spreadsheets/d/abc/preview',
  ],
  [
    'https://docs.google.com/spreadsheets/d/abc/gviz/chartiframe?oid=1',
    'https://docs.google.com/spreadsheets/d/abc/gviz/chartiframe?oid=1',
  ],
]

describe('googlesheets', () => {
  it.each(embedCases)('should read %s as the %s frame', (value, key, params) => {
    expectRead(googlesheets, [value, key, params], false)
  })

  it.each(refusedEmbedValues)('should return undefined for %s', (value) => {
    expect(googlesheets.readUrl(value)).toBeUndefined()
  })

  it.each(embedMainUrlCases)('should write %s as its main URL', (value, expected) => {
    expectMainUrl(googlesheets, [value, expected], false)
  })

  it.each(variantMainUrlCases)('should build %s back through its variant', (value, expected) => {
    const read = googlesheets.readUrl(value)
    const select = (row: NonNullable<typeof read>['row']) => row.variant === read?.row.variant

    expect(read && googlesheets.buildUrl(read.key, read.values, { select })).toBe(expected)
  })

  it.each(embedPageUrlCases)('should build the page of %s as %s', (value, expected) => {
    expect(googlesheets.getPageUrl(value)).toBe(expected)
  })

  it('should write a published sheet whose path doubles the slash before its id', () => {
    const value =
      'https://docs.google.com/spreadsheets/d/e//2PACX-1vRu96x6GEP9i0hMcHTcR72FzgU8LHKu6nY0-GPLiy2K6jl5GCvWuF-S7BlG1yLaZRyISf_OQ2ODnryr/pubhtml?gid=1173473883&single=true'
    const expected =
      'https://docs.google.com/spreadsheets/d/e/2PACX-1vRu96x6GEP9i0hMcHTcR72FzgU8LHKu6nY0-GPLiy2K6jl5GCvWuF-S7BlG1yLaZRyISf_OQ2ODnryr/pubhtml?gid=1173473883&single=true'

    expect(googlesheets.getMainUrl(value)).toBe(expected)
  })

  it('should write a link whose ampersands are entities as its main URL', () => {
    const value =
      'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pub?gid=1&amp;single=true&amp;output=html'
    const expected =
      'https://docs.google.com/spreadsheets/d/1U3GGl7tMh_RcurZevHcKkAmnLKy90MfNvid05MeWju0/pubhtml?gid=1&single=true'

    expect(googlesheets.getMainUrl(value)).toBe(expected)
  })
})
